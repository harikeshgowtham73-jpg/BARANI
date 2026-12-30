import { useState } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  MessageCircle,
  User,
} from 'lucide-react';
import {
  BRAND_IMAGES,
  STUDIO_INFO,
  type AccountRole,
  type PortalSession,
} from '../data/catalog';
import { BrandMark } from './BrandMark';
import { ResilientImage } from './ResilientImage';

interface LoginViewProps {
  onBackToWebsite: () => void;
  onRequestAccess: () => void;
  onAuthenticated: (session: PortalSession) => void;
}

export function LoginView({
  onBackToWebsite,
  onRequestAccess,
  onAuthenticated,
}: LoginViewProps) {
  const [role, setRole] = useState<AccountRole>('client');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; tone: 'success' | 'info' | 'error' } | null>(null);

  const [otpMode, setOtpMode] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  const subtitle =
    role === 'dealer'
      ? 'Sign in with your partner ID to access wholesale catalogues, CAD templates, and bulk quotes.'
      : 'Enter your registered email or mobile number to access your custom door orders.';

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedIdentifier = identifier.trim();

    if (otpMode) {
      if (!trimmedIdentifier) {
        setFeedback({
          tone: 'error',
          message: 'Please enter your registered mobile number or email to receive a WhatsApp OTP.',
        });
        return;
      }
      if (otpCode.trim().length !== 6) {
        setFeedback({
          tone: 'error',
          message: 'Please enter the 6-digit verification code sent to your WhatsApp.',
        });
        return;
      }
      setFeedback({
        tone: 'success',
        message: `Welcome back to ${STUDIO_INFO.brandName}. Signing you into your portal...`,
      });
      window.setTimeout(() => {
        onAuthenticated({
          identifier: trimmedIdentifier,
          role,
          remember,
          signedInAt: new Date().toISOString(),
          authMethod: 'whatsapp-otp',
        });
      }, 450);
      return;
    }

    const trimmedPassword = password.trim();
    if (!trimmedIdentifier || !trimmedPassword) {
      setFeedback({
        tone: 'error',
        message: 'Please enter both your email/mobile number and password.',
      });
      return;
    }

    setFeedback({
      tone: 'success',
      message: `Welcome back to ${STUDIO_INFO.brandName}. Signing you into your portal...`,
    });

    window.setTimeout(() => {
      onAuthenticated({
        identifier: trimmedIdentifier,
        role,
        remember,
        signedInAt: new Date().toISOString(),
        authMethod: 'password',
      });
    }, 450);
  };

  const handleWhatsappOtpClick = () => {
    if (!otpMode) {
      setOtpMode(true);
      setFeedback({
        tone: 'info',
        message: 'A 6-digit verification code has been queued for your registered WhatsApp number. Enter any 6 digits to open the portal.',
      });
    } else {
      setOtpMode(false);
      setOtpCode('');
      setFeedback(null);
    }
  };

  const handleForgotPassword = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setFeedback({
      tone: 'info',
      message: 'Enter your registered email or mobile number above and our support team will send a reset link.',
    });
  };

  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-ivory-white text-ink-dark">
      {/* Left Brand & Emblem Showcase Panel */}
      <section className="lg:col-span-6 relative bg-matte-black text-ink-light flex flex-col justify-between p-gutter-lg sm:p-gutter-xl lg:p-section-md border-b lg:border-b-0 lg:border-r border-royal-gold/40 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <ResilientImage
            src={BRAND_IMAGES.heroEntrance}
            alt=""
            className="w-full h-full object-cover opacity-20"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-matte-black/90 via-matte-black/80 to-deep-brown-dark/95" />
        </div>

        {/* Top Back Navigation */}
        <div className="relative z-10 flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={onBackToWebsite}
            className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-ink-light-muted hover:text-royal-gold-bright transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold rounded"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Website</span>
          </button>

          <span className="font-label text-label-sm uppercase tracking-widest text-royal-gold-bright border border-royal-gold/40 rounded px-2.5 py-1 whitespace-nowrap">
            Client &amp; Dealer Portal
          </span>
        </div>

        {/* Centered Brand Emblem & Identity */}
        <div className="relative z-10 my-section-sm lg:my-0 flex flex-col items-center text-center gap-gutter-lg max-w-md mx-auto">
          <BrandMark
            className="w-44 h-44 sm:w-52 sm:h-52 rounded-md border-2 border-royal-gold/70 bg-matte-black overflow-hidden p-1 shrink-0"
            imgClassName="w-full h-full object-cover rounded"
            alt="OHM DOORS & DESIGNERS Vel and CNC Machine Gold Emblem"
          />

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-royal-gold">
              Traditional Elegance • Modern Designs
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-ivory-white text-balance">
              {STUDIO_INFO.brandName}
            </h1>
            <p className="font-body text-body-md text-ink-light-muted text-pretty">
              Review custom CNC door carving proofs, track manufacturing milestones, and manage site installation schedules from one portal.
            </p>
          </div>

          <div className="w-full grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-royal-gold/30 text-left">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg text-royal-gold-bright tabular-nums">
                CNC
              </span>
              <span className="font-label text-label-sm text-ink-light-muted">
                Design Proofs
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg text-royal-gold-bright tabular-nums">
                Live
              </span>
              <span className="font-label text-label-sm text-ink-light-muted">
                Order Status
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg text-royal-gold-bright tabular-nums">
                24/7
              </span>
              <span className="font-label text-label-sm text-ink-light-muted">
                Quote History
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Studio Location */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-gutter-md text-ink-light-muted font-label text-label-sm border-t border-royal-gold/25 pt-gutter-md">
          <span>Owner: {STUDIO_INFO.owner} • Chennai</span>
          <span className="tabular-nums">{STUDIO_INFO.phoneDisplay}</span>
        </div>
      </section>

      {/* Right Sign-In Form Panel */}
      <section className="lg:col-span-6 bg-ivory-white flex items-center justify-center p-gutter-lg sm:p-gutter-xl lg:p-section-md">
        <div className="w-full max-w-md flex flex-col gap-gutter-lg">
          {/* Account Type Switcher */}
          <div
            className="grid grid-cols-2 bg-ivory-muted border border-border-ivory rounded p-1 gap-1"
            role="tablist"
            aria-label="Account type"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === 'client'}
              onClick={() => {
                setRole('client');
                setFeedback(null);
              }}
              className={`rounded py-2 px-gutter-md font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                role === 'client'
                  ? 'bg-matte-black text-royal-gold-bright'
                  : 'text-ink-muted hover:text-ink-dark'
              }`}
            >
              Client Login
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={role === 'dealer'}
              onClick={() => {
                setRole('dealer');
                setFeedback(null);
              }}
              className={`rounded py-2 px-gutter-md font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                role === 'dealer'
                  ? 'bg-matte-black text-royal-gold-bright'
                  : 'text-ink-muted hover:text-ink-dark'
              }`}
            >
              Dealer &amp; Architect
            </button>
          </div>

          {/* Sign-In Card */}
          <div className="bg-ivory-card border border-border-ivory rounded-md p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink-dark">
                Sign In to Your Account
              </h2>
              <p className="font-body text-body-md text-ink-muted text-pretty">
                {subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
              {/* Email or Phone */}
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="login-identifier" className="font-label text-label-lg text-ink-dark">
                  {role === 'dealer' ? 'Partner ID, Email or Mobile' : 'Email or Mobile Number'}
                </label>
                <div className="relative">
                  <User
                    className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="login-identifier"
                    name="identifier"
                    type="text"
                    required
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder={
                      role === 'dealer'
                        ? 'OHM-D-104 or partner@studio.com'
                        : 'name@example.com or +91 96294 24164'
                    }
                    className="w-full rounded border border-border-ivory bg-ivory-white pl-10 pr-3.5 py-2.5 font-body text-body-md text-ink-dark placeholder:text-ink-muted/60 focus:border-deep-brown focus:ring-1 focus:ring-deep-brown focus:outline-none"
                  />
                </div>
              </div>

              {/* Password or WhatsApp OTP */}
              {!otpMode ? (
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <label htmlFor="login-password" className="font-label text-label-lg text-ink-dark">
                      Password
                    </label>
                    <a
                      href="#forgot-password"
                      onClick={handleForgotPassword}
                      className="font-label text-label-sm text-peacock-green hover:text-peacock-green-dark transition-colors duration-150"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded border border-border-ivory bg-ivory-white pl-10 pr-11 py-2.5 font-body text-body-md text-ink-dark placeholder:text-ink-muted/60 focus:border-deep-brown focus:ring-1 focus:ring-deep-brown focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink-dark transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal-gold rounded p-0.5"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="login-otp" className="font-label text-label-lg text-ink-dark">
                    6-Digit WhatsApp OTP
                  </label>
                  <input
                    id="login-otp"
                    name="otp"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="••••••"
                    className="w-full rounded border border-border-ivory bg-ivory-white px-3.5 py-2.5 font-mono text-body-lg tracking-[0.4em] text-center text-ink-dark placeholder:text-ink-muted/50 focus:border-deep-brown focus:ring-1 focus:ring-deep-brown focus:outline-none"
                  />
                </div>
              )}

              {/* Remember Me */}
              <label className="inline-flex items-center gap-gutter-sm cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-border-ivory text-deep-brown focus:ring-deep-brown"
                />
                <span className="font-body text-body-md text-ink-muted">
                  Keep me signed in on this device
                </span>
              </label>

              {/* Primary Submit CTA */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm bg-royal-gold text-matte-black px-gutter-lg py-3 rounded font-label text-label-lg font-semibold transition-colors duration-150 hover:bg-royal-gold-bright cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-brown"
              >
                <span>{otpMode ? 'Verify & Sign In' : 'Sign In'}</span>
                <LogIn className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Divider */}
              <div className="flex items-center gap-gutter-md py-gutter-xs">
                <div className="h-px flex-1 bg-border-ivory" />
                <span className="font-label text-label-sm uppercase tracking-wider text-ink-muted">
                  Or
                </span>
                <div className="h-px flex-1 bg-border-ivory" />
              </div>

              {/* WhatsApp OTP Toggle */}
              <button
                type="button"
                onClick={handleWhatsappOtpClick}
                className="w-full inline-flex items-center justify-center gap-gutter-sm bg-peacock-green-dark text-ivory-card px-gutter-lg py-3 rounded font-label text-label-lg transition-colors duration-150 hover:bg-matte-black cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-peacock-green"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{otpMode ? 'Use Password Instead' : 'Sign In with WhatsApp OTP'}</span>
              </button>

              {/* Status Feedback */}
              {feedback && (
                <div
                  role={feedback.tone === 'error' ? 'alert' : 'status'}
                  className={`rounded border p-gutter-md font-body text-body-md ${
                    feedback.tone === 'error'
                      ? 'border-deep-brown bg-ivory-muted text-deep-brown'
                      : 'border-peacock-green bg-ivory-white text-ink-dark'
                  }`}
                >
                  {feedback.message}
                </div>
              )}
            </form>
          </div>

          {/* Bottom Account Request Link */}
          <p className="text-center font-body text-body-md text-ink-muted">
            New to {STUDIO_INFO.brandName}?{' '}
            <button
              type="button"
              onClick={onRequestAccess}
              className="font-semibold text-deep-brown hover:text-royal-gold-deep underline underline-offset-4 transition-colors duration-150 cursor-pointer"
            >
              Request Portal Access
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}
