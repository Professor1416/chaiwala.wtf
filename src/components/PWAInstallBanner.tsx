import React, { useEffect, useState } from 'react';
import { Download, WifiOff, CheckCircle2, Sparkles, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const PWAInstallBanner: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [showBanner, setShowBanner] = useState(true);
  const [offlineToast, setOfflineToast] = useState(false);

  useEffect(() => {
    // Check if running in standalone / PWA mode
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    if (isStandalone) {
      setIsInstalled(true);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    const handleOnline = () => {
      setIsOffline(false);
    };

    const handleOffline = () => {
      setIsOffline(true);
      setOfflineToast(true);
      setTimeout(() => setOfflineToast(false), 5000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } catch (err) {
      console.error('PWA Installation error:', err);
    }
  };

  return (
    <>
      {/* Offline Status Bar Toast */}
      {isOffline && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full border border-amber-500/40 bg-stone-900/95 px-4 py-1.5 text-xs font-semibold text-amber-200 shadow-xl backdrop-blur-md animate-pulse">
          <WifiOff className="h-4 w-4 text-amber-400" />
          <span>Offline Mode Active • Audio & Scenes cached</span>
        </div>
      )}

      {/* Connection Restored Toast */}
      {offlineToast && !isOffline && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full border border-emerald-500/40 bg-stone-900/95 px-4 py-1.5 text-xs font-semibold text-emerald-200 shadow-xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>Internet Connection Restored</span>
        </div>
      )}

      {/* PWA Install Button (Prompt) */}
      {!isInstalled && deferredPrompt && showBanner && (
        <div className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-40 max-w-xs animate-fade-in">
          <div className="relative flex items-center gap-3 rounded-2xl border border-amber-500/40 bg-stone-950/90 p-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.85)] backdrop-blur-md text-amber-100">
            <button
              onClick={() => setShowBanner(false)}
              className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-stone-800 text-stone-400 hover:bg-stone-700 hover:text-white transition"
              title="Close"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>

            <div className="flex-1 text-left">
              <h4 className="text-xs font-bold tracking-wide text-amber-200 uppercase">
                Install Tapri App
              </h4>
              <p className="text-[11px] text-amber-100/70 leading-tight">
                Play offline anytime on your home screen
              </p>
            </div>

            <button
              onClick={handleInstallClick}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 px-3 py-2 text-xs font-bold text-stone-950 shadow-md hover:brightness-110 active:scale-95 transition"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Install</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
