# ─────────────────────────────────────────────────────────────────
# Stage 1: BUILDER — compile the React frontend
# ─────────────────────────────────────────────────────────────────
FROM node:20-bookworm-slim AS builder

WORKDIR /build

# Accept Supabase config as Docker build args
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_ANON_KEY=$VITE_SUPABASE_ANON_KEY

# Copy package files & install frontend deps
COPY package*.json ./
RUN npm install

# Copy source and build React frontend → outputs to /build/dist/
COPY index.html app.html login.html vite.config.js eslint.config.js ./
COPY public/ ./public/
COPY src/ ./src/
RUN npm run build

# ─────────────────────────────────────────────────────────────────
# Stage 2: SANDBOX — helper that isolates student programs
# ─────────────────────────────────────────────────────────────────
FROM node:20-bookworm-slim AS sandbox
RUN apt-get update && apt-get install -y --no-install-recommends gcc libc6-dev
COPY server/sandbox/sc-sandbox.c /sc-sandbox.c
RUN gcc -O2 -Wall -Wextra -Werror -o /sc-sandbox /sc-sandbox.c

# ─────────────────────────────────────────────────────────────────
# Stage 3: RUNTIME — lean production image with GCC baked in
# ─────────────────────────────────────────────────────────────────
FROM node:20-bookworm-slim AS runtime

ENV DEBIAN_FRONTEND=noninteractive

# CRITICAL FIX: Create /data/compiler-tmp FIRST before apt-get install runs,
# because if TMPDIR=/data/compiler-tmp is set in Coolify env vars,
# apt package post-install scripts (like ca-certificates) use mktemp in TMPDIR.
RUN mkdir -p /tmp /data/compiler-tmp && chmod 777 /tmp /data/compiler-tmp

# Install GCC, G++, Make, Python3, Java (JDK) & curl for healthcheck
# python-is-python3 creates /usr/bin/python → python3 (Debian Bookworm package name)
# default-jdk installs javac + java (OpenJDK) for interactive Java execution
RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    g++ \
    make \
    python3 \
    python-is-python3 \
    default-jdk \
    ca-certificates \
    curl \
    tini \
    procps \
    findutils \
    && rm -rf /var/lib/apt/lists/* \
    && ln -sf /usr/bin/python3 /usr/local/bin/python || true

# Create app user
RUN groupadd --gid 1001 appuser && \
    useradd --uid 1001 --gid appuser --shell /bin/bash --create-home appuser

# Ensure permissions on /data/compiler-tmp
# 711: student programs can use their own folder but cannot list other students' folders
RUN chown -R appuser:appuser /data/compiler-tmp && chmod 711 /data/compiler-tmp

# Setuid root so it can switch to a throwaway user; only the server's group may run it
COPY --from=sandbox --chown=root:appuser --chmod=4750 /sc-sandbox /usr/local/bin/sc-sandbox

WORKDIR /app

# Copy compiled frontend from builder
COPY --from=builder /build/dist ./dist

# Copy server package files and install server dependencies
COPY server/package*.json ./server/
RUN cd server && npm install

# Copy server source code
COPY server/ ./server/

# Student programs run as other users and must not read the server's source code
RUN chown root:appuser /app && chmod 750 /app

EXPOSE 10000

USER appuser

HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD curl -f -m 8 http://localhost:${PORT:-10000}/api/health || exit 1

# tini reaps leftover processes; the supervisor restarts the server if it crashes or freezes
ENTRYPOINT ["/usr/bin/tini", "--"]
CMD ["node", "server/supervisor.js"]
