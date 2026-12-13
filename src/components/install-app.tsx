"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/components/store-context";

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

export function InstallApp() {
  const { en } = useStore();
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setDismissed(sessionStorage.getItem("nawa-install-dismissed") === "1");
      setInstalled(window.matchMedia("(display-mode: standalone)").matches ||
        ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone)));
      setReady(true);
    });

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallPromptEvent);
    };
    const onInstalled = () => { setInstalled(true); setInstallEvent(null); setShowHelp(false); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!ready || dismissed || installed) return null;

  async function install() {
    if (!installEvent) { setShowHelp(true); return; }
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setInstallEvent(null);
  }

  function close() {
    setShowHelp(false);
    setDismissed(true);
    sessionStorage.setItem("nawa-install-dismissed", "1");
  }

  return (
    <aside className="pwa-install" aria-label={en ? "Install the app" : "تثبيت التطبيق"}>
      <div className="pwa-install-mark" aria-hidden="true">ن</div>
      <div className="pwa-install-copy">
        <strong>{en ? "Take Nawa with you" : "خذ نواة معك"}</strong>
        <span>{en ? "Install on your phone for quick access." : "ثبّت التطبيق على هاتفك للوصول السريع."}</span>
        {showHelp && <p role="status">{en
          ? "iPhone: tap Share, then Add to Home Screen. Android: open the browser menu and choose Install app or Add to Home screen."
          : "للآيفون: اضغط مشاركة ثم إضافة إلى الشاشة الرئيسية. لأندرويد: افتح قائمة المتصفح واختر تثبيت التطبيق أو الإضافة إلى الشاشة الرئيسية."}</p>}
      </div>
      <button className="pwa-install-action" onClick={install}>{en ? "Install" : "تثبيت"}</button>
      <button className="pwa-install-close" onClick={close} aria-label={en ? "Dismiss" : "إغلاق"}>×</button>
    </aside>
  );
}
