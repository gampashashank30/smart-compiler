import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../useAuth.js';
import { supabase } from '../supabaseClient.js';
import workspaceBg from './Modern Purple Coding Workspace.webp';
import styles from './LoginPage.module.css';

function AlertIcon({ variant }) {
  if (variant === 'success') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    );
  }
  if (variant === 'info') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    );
  }
  if (variant === 'warning') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

function formatAuthError(err, email) {
  const msg = err?.message || '';
  if (err?.code === 'user_already_exists' || /already\s*registered|already\s*exists/i.test(msg)) {
    return {
      variant: 'warning',
      title: 'Account already exists',
      description: email?.trim()
        ? `An account for ${email.trim()} is already registered. Sign in to continue.`
        : 'This email is already registered. Sign in to continue.',
      action: 'signin',
    };
  }
  if (/invalid login credentials/i.test(msg)) {
    return {
      variant: 'error',
      title: 'Incorrect email or password',
      description: 'Check your email and password, then try again.',
    };
  }
  if (/email not confirmed/i.test(msg)) {
    return {
      variant: 'warning',
      title: 'Email not verified',
      description: 'Open the verification link sent to your inbox before signing in.',
    };
  }
  if (/at least 6 characters/i.test(msg)) {
    return {
      variant: 'error',
      title: 'Password is too short',
      description: 'Use at least 6 characters for your password.',
    };
  }
  return {
    variant: 'error',
    title: 'Authentication failed',
    description: msg || 'Something went wrong. Please try again.',
  };
}

export default function LoginPage() {
  const { user, loading: sessionLoading, signInWithGoogle, signInWithEmail, signUpWithEmail } = useAuth();
  const [isSignUp, setIsSignUp] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // { variant: 'error' | 'warning' | 'info' | 'success', title: string, description: string, action?: 'signin' }
  const [alertState, setAlertState] = useState(null);
  const [loading, setLoading] = useState(false);

  const passwordInputRef = useRef(null);

  // Preload desktop background immediately while auth session check is in flight
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(min-width: 901px)').matches) {
      const img = new Image();
      img.decoding = 'async';
      img.src = workspaceBg;
    }
  }, []);

  // If user is already authenticated, redirect to the app immediately
  useEffect(() => {
    if (user) {
      window.location.href = '/app.html';
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setAlertState({
        variant: 'error',
        title: 'Missing details',
        description: 'Please enter both your email address and password.',
      });
      return;
    }
    if (password.length < 6) {
      setAlertState({
        variant: 'error',
        title: 'Password is too short',
        description: 'Use at least 6 characters for your password.',
      });
      return;
    }

    setAlertState(null);
    setLoading(true);

    try {
      if (isSignUp) {
        await signUpWithEmail(email, password);
        // Try to automatically sign in right after signup
        try {
          await signInWithEmail(email, password);
          window.location.href = '/app.html';
        } catch {
          // If auto-signin fails (e.g. email confirmation required), notify them
          setAlertState({
            variant: 'success',
            title: 'Check your email',
            description: `We sent a confirmation link to ${email.trim()}. Verify your email, then sign in.`,
          });
          setIsSignUp(false);
          setPassword('');
        }
      } else {
        await signInWithEmail(email, password);
        window.location.href = '/app.html';
      }
    } catch (err) {
      setAlertState(formatAuthError(err, email));
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchToSignIn = () => {
    setIsSignUp(false);
    setAlertState({
      variant: 'info',
      title: 'Sign in to continue',
      description: email.trim()
        ? `Enter your password for ${email.trim()}, or continue with Google.`
        : 'Enter your password or continue with Google.',
    });
    setTimeout(() => passwordInputRef.current?.focus(), 0);
  };

  const handleGoogleSignIn = async () => {
    setAlertState(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAlertState(formatAuthError(err, email));
    }
  };

  // Graceful guest mode bypass if Supabase credentials are not set
  const handleGuestBypass = () => {
    const mockUser = { id: 'guest-user-id', email: 'guest@example.com' };
    const mockSession = { user: mockUser, access_token: 'dummy-access-token' };
    localStorage.setItem('supabase-mock-session', JSON.stringify(mockSession));
    window.location.href = '/app.html';
  };

  if (sessionLoading) {
    return (
      <div className={styles.loadingScreen}>
        <div className={styles.spinner}></div>
        <div className={styles.loadingText}>Initializing SmartCompiler...</div>
      </div>
    );
  }

  const alertVariantClass = alertState
    ? {
        error: styles.alertError,
        warning: styles.alertWarning,
        info: styles.alertInfo,
        success: styles.alertSuccess,
      }[alertState.variant]
    : '';

  return (
    <div className={styles.pageContainer}>
      {/* Desktop full-bleed background illustration (illustration sits on the right) */}
      <div
        className={styles.bgArtwork}
        style={{ backgroundImage: `url("${workspaceBg}")` }}
        aria-hidden="true"
      />
      <div className={styles.bgLeftFade} aria-hidden="true" />

      <div className={styles.leftColumn}>
        <div className={styles.authCard}>
        {/* Logo and Branding */}
        <div className={styles.logoSection}>
          <div className={styles.logoBox}>
            <svg width="40" height="40" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="6" width="500" height="500" rx="108" fill="#0B192C" stroke="#1E293B" strokeWidth="12" />
              <path d="M200 140 L110 256 L200 372" stroke="white" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M312 140 L402 256 L312 372" stroke="white" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M256 166 Q256 256 316 256 Q256 256 256 346 Q256 256 196 256 Q256 256 256 166 Z" fill="#FF7A00" />
            </svg>
          </div>
          <h1 className={styles.brandTitle}>
            <span className={styles.titleSmart}>Smart</span>
            <span className={styles.titleCompiler}>Compiler</span>
          </h1>
          <p className={styles.brandSubtitle}>Write · Analyze · Learn</p>
        </div>

        {/* Tab Selector */}
        <div className={styles.tabSelector}>
          <button 
            type="button"
            className={`${styles.tabBtn} ${!isSignUp ? styles.activeTab : ''}`}
            onClick={() => { setIsSignUp(false); setAlertState(null); }}
          >
            Sign In
          </button>
          <button 
            type="button"
            className={`${styles.tabBtn} ${isSignUp ? styles.activeTab : ''}`}
            onClick={() => { setIsSignUp(true); setAlertState(null); }}
          >
            Register
          </button>
        </div>

        {/* Structured Auth Alert */}
        {alertState && (
          <div className={`${styles.alertBox} ${alertVariantClass}`} role="alert">
            <span className={styles.alertIconWrap}>
              <AlertIcon variant={alertState.variant} />
            </span>
            <div className={styles.alertBody}>
              <div className={styles.alertTitle}>{alertState.title}</div>
              <p className={styles.alertDesc}>{alertState.description}</p>
              {alertState.action === 'signin' && (
                <button
                  type="button"
                  className={styles.alertActionBtn}
                  onClick={handleSwitchToSignIn}
                >
                  Sign in instead
                </button>
              )}
            </div>
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email" className={styles.label}>Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (alertState?.variant === 'error' || alertState?.variant === 'warning') {
                  setAlertState(null);
                }
              }}
              placeholder="you@example.com"
              required
              className={styles.input}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password" className={styles.label}>Password</label>
            <input
              ref={passwordInputRef}
              type="password"
              id="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (alertState?.variant === 'error') {
                  setAlertState(null);
                }
              }}
              placeholder="••••••••"
              required
              className={styles.input}
            />
          </div>

          <button 
            type="submit" 
            className={styles.submitBtn} 
            disabled={loading}
          >
            {loading ? (
              <div className={styles.btnSpinner}></div>
            ) : isSignUp ? (
              'Create Account'
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className={styles.divider}>
          <span className={styles.dividerLine}></span>
          <span className={styles.dividerText}>or continue with</span>
          <span className={styles.dividerLine}></span>
        </div>

        {/* Social Authentication */}
        <button 
          onClick={handleGoogleSignIn} 
          className={styles.googleBtn}
          title="Sign in with Google"
        >
          <span className={styles.googleIcon}>
            <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
          </span>
          Google
        </button>

        {/* Legal notice & policy links required for Google OAuth verification */}
        <p className={styles.legalNotice}>
          By signing in, you agree to SmartCompiler's{' '}
          <a href="/terms.html" target="_blank" rel="noopener noreferrer">Terms of Service</a>
          {' '}and{' '}
          <a href="/privacy-policy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
        </p>

        {/* Demo Bypass / Fallback Mode Details */}
        {(!supabase || supabase.isDummy) && (
          <div className={styles.demoNotice}>
            <p>Supabase parameters are not configured in `.env` yet.</p>
            <button onClick={handleGuestBypass} className={styles.guestLink}>
              Proceed in Guest / Demo Mode
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
