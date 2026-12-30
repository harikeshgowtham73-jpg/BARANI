import { useCallback, useEffect, useState } from 'react';
import { LoginView } from './components/LoginView';
import { PortalDashboard } from './components/PortalDashboard';
import { WebsiteView } from './components/WebsiteView';
import {
  STUDIO_INFO,
  type AppView,
  type EnquiryRecord,
  type PortalSession,
} from './data/catalog';

const ENQUIRIES_STORAGE_KEY = 'ohm_doors_enquiries_v1';
const SESSION_STORAGE_KEY = 'ohm_doors_portal_session_v1';

function readStoredEnquiries(): EnquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(ENQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredSession(): PortalSession | null {
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.identifier === 'string' ? parsed : null;
  } catch {
    return null;
  }
}

function viewFromHash(): AppView {
  const hash = window.location.hash.toLowerCase();
  if (hash === '#/login') return 'login';
  if (hash === '#/portal') return 'portal';
  return 'website';
}

export default function App() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(() => readStoredEnquiries());
  const [session, setSession] = useState<PortalSession | null>(() => readStoredSession());
  const [view, setView] = useState<AppView>(() => {
    const initial = viewFromHash();
    if (initial === 'portal' && !readStoredSession()) {
      return 'login';
    }
    return initial;
  });
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);

  useEffect(() => {
    if (view === 'login') {
      document.title = `Sign In — ${STUDIO_INFO.brandName}`;
    } else if (view === 'portal') {
      document.title = `Client & Dealer Portal — ${STUDIO_INFO.brandName}`;
    } else {
      document.title = `${STUDIO_INFO.brandName} — ${STUDIO_INFO.tagline}`;
    }
  }, [view]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = viewFromHash();
      if (next === 'portal' && !session) {
        setView('login');
      } else {
        setView(next);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [session]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(enquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [enquiries]);

  const navigateTo = useCallback((nextView: AppView, targetSection?: string) => {
    setView(nextView);
    if (nextView === 'login') {
      window.history.replaceState(null, '', '#/login');
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (nextView === 'portal') {
      window.history.replaceState(null, '', '#/portal');
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      window.history.replaceState(null, '', targetSection ? `#${targetSection}` : '#home');
      if (targetSection) {
        setScrollTarget(targetSection);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  }, []);

  const handleOpenLogin = useCallback(() => {
    navigateTo(session ? 'portal' : 'login');
  }, [navigateTo, session]);

  const handleAuthenticated = useCallback(
    (newSession: PortalSession) => {
      setSession(newSession);
      if (newSession.remember) {
        try {
          window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(newSession));
        } catch {
          // Ignore storage quota errors
        }
      } else {
        try {
          window.localStorage.removeItem(SESSION_STORAGE_KEY);
        } catch {
          // Ignore
        }
      }
      navigateTo('portal');
    },
    [navigateTo]
  );

  const handleSignOut = useCallback(() => {
    setSession(null);
    try {
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore
    }
    navigateTo('login');
  }, [navigateTo]);

  const handleSubmitEnquiry = useCallback((entry: Omit<EnquiryRecord, 'id' | 'submittedAt'>) => {
    const newRecord: EnquiryRecord = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      submittedAt: new Date().toISOString(),
    };
    setEnquiries((prev) => [newRecord, ...prev]);
  }, []);

  const handleDeleteEnquiry = useCallback((id: string) => {
    setEnquiries((prev) => prev.filter((item) => item.id !== id));
  }, []);

  if (view === 'login') {
    return (
      <LoginView
        onBackToWebsite={() => navigateTo('website')}
        onRequestAccess={() => navigateTo('website', 'contact')}
        onAuthenticated={handleAuthenticated}
      />
    );
  }

  if (view === 'portal' && session) {
    return (
      <PortalDashboard
        session={session}
        enquiries={enquiries}
        onBackToWebsite={() => navigateTo('website')}
        onNewEnquiry={() => navigateTo('website', 'contact')}
        onDeleteEnquiry={handleDeleteEnquiry}
        onSignOut={handleSignOut}
      />
    );
  }

  return (
    <WebsiteView
      onOpenLogin={handleOpenLogin}
      isSignedIn={Boolean(session)}
      onSubmitEnquiry={handleSubmitEnquiry}
      initialScrollTarget={scrollTarget}
      onClearScrollTarget={() => setScrollTarget(null)}
    />
  );
}
