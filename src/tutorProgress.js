import { supabase } from './supabaseClient.js';

const CACHE_PREFIX = 'sc_tutor_done';

function cacheKey(userId, language) {
  return `${CACHE_PREFIX}_${userId || 'guest'}_${language}`;
}

function readLocalSet(userId, language) {
  try {
    const raw = localStorage.getItem(cacheKey(userId, language));
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter(x => typeof x === 'string' && x)) : new Set();
  } catch {
    return new Set();
  }
}

function writeLocalSet(userId, language, topicSet) {
  try {
    localStorage.setItem(cacheKey(userId, language), JSON.stringify(Array.from(topicSet)));
  } catch {
    // Ignore storage quota or private browsing failures
  }
}

/**
 * Resolve the currently signed-in Supabase user ID (or null for guest/mock mode).
 */
async function getAuthenticatedUserId(sbClient = supabase) {
  try {
    const { data: { session } } = await sbClient.auth.getSession();
    return session?.user?.id || null;
  } catch {
    return null;
  }
}

/**
 * Return cached completed topics immediately (for instant UI hydration) and,
 * when signed in, fetch the authoritative list from user_analytics.tutor_progress.
 *
 * @param {'c'|'python'|'java'} language
 * @param {object} [opts] - optional dependency overrides for unit tests
 * @returns {Promise<Set<string>>}
 */
export async function loadCompletedTopics(language, opts = {}) {
  const sbClient = opts.supabaseClient || supabase;
  const userId = opts.userId !== undefined ? opts.userId : await getAuthenticatedUserId(sbClient);
  const localSet = readLocalSet(userId, language);

  if (!userId) {
    return localSet;
  }

  try {
    const { data, error } = await sbClient
      .from('user_analytics')
      .select('tutor_progress')
      .eq('id', userId)
      .maybeSingle();

    if (error || !data) {
      return localSet;
    }

    const remoteArr = Array.isArray(data.tutor_progress?.[language]) ? data.tutor_progress[language] : [];
    const merged = new Set([...remoteArr, ...localSet]);

    // Sync any topics completed offline/before DB column existed back into Supabase once
    const unsyncedLocal = [...localSet].filter(id => !remoteArr.includes(id));
    for (const topicId of unsyncedLocal) {
      try {
        await sbClient.rpc('mark_tutor_topic_completed', {
          p_language: language,
          p_topic_id: topicId,
        });
      } catch {
        // Keep local cache if RPC fails (e.g., migration not yet applied)
      }
    }

    writeLocalSet(userId, language, merged);
    return merged;
  } catch {
    return localSet;
  }
}

/**
 * Read synchronous local cache so initial render doesn't lose checkmarks while DB loads.
 * Returns null if userId isn't cached synchronously; callers merge when async load finishes.
 */
export function getCachedCompletedTopics(language, userId = null) {
  return readLocalSet(userId, language);
}

/**
 * Persist ONLY topic completion status for a single topic in localStorage + Supabase.
 * Does NOT store current step, code drafts, quiz state, or last-opened topic.
 *
 * @param {'c'|'python'|'java'} language
 * @param {string} topicId
 * @param {object} [opts]
 * @returns {Promise<Set<string>>}
 */
export async function markTopicCompleted(language, topicId, opts = {}) {
  if (!topicId) return new Set();

  const sbClient = opts.supabaseClient || supabase;
  const userId = opts.userId !== undefined ? opts.userId : await getAuthenticatedUserId(sbClient);

  const nextSet = readLocalSet(userId, language);
  nextSet.add(topicId);
  writeLocalSet(userId, language, nextSet);

  if (userId) {
    try {
      const { data, error } = await sbClient.rpc('mark_tutor_topic_completed', {
        p_language: language,
        p_topic_id: topicId,
      });
      if (!error && data && Array.isArray(data[language])) {
        const synced = new Set([...data[language], topicId]);
        writeLocalSet(userId, language, synced);
        return synced;
      }
    } catch {
      // Fall back to local cache so UI still shows completion
    }
  }

  return nextSet;
}
