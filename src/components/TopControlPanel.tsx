import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactElement } from "react";
import { Bell, LogOut, Mic, Moon, Settings, User } from "lucide-react";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { getInitialTheme, setTheme, type Theme } from "@/utils/theme";

interface Notification {
  id: number;
  title: string;
  detail: string;
}

const notifications: Notification[] = [
  { id: 1, title: "Safety zone updated", detail: "Your monitored area is clear." },
  { id: 2, title: "New route insight", detail: "A safer route is available nearby." },
  { id: 3, title: "Guardian check-in", detail: "Your trusted contact checked in." },
];

/** Premium header controls: notifications, voice input, theme and profile actions. */
export function TopControlPanel(): ReactElement {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [unreadCount, setUnreadCount] = useState<number>(notifications.length);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [theme, setCurrentTheme] = useState<Theme>("dark");
  const { isListening, transcript, isSupported, toggleListening } = useSpeechRecognition();

  // Restore the persisted colour mode as soon as this client component mounts.
  useEffect(() => {
    const savedTheme = getInitialTheme();
    setCurrentTheme(savedTheme);
    setTheme(savedTheme);
  }, []);

  // A single outside-click listener closes either floating menu.
  useEffect(() => {
    const closeMenus = (event: MouseEvent): void => {
      if (!panelRef.current?.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", closeMenus);
    return () => document.removeEventListener("mousedown", closeMenus);
  }, []);

  const openNotifications = (): void => {
    setIsNotificationsOpen((open) => !open);
    setIsProfileOpen(false);
    setUnreadCount(0); // Opening the tray marks its sample items as read.
  };

  const changeTheme = (): void => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setCurrentTheme(nextTheme);
    setTheme(nextTheme);
  };

  const handleProfileAction = (event: ReactMouseEvent<HTMLButtonElement>): void => {
    console.log(`Profile action: ${event.currentTarget.name}`);
    setIsProfileOpen(false);
  };

  return (
    <div
      ref={panelRef}
      className="relative flex items-center gap-2 rounded-2xl border border-[var(--control-border)] bg-[var(--control-panel)] p-2 text-[var(--control-text)] shadow-[0_12px_45px_rgba(0,0,0,0.42),0_0_28px_rgba(14,165,233,0.08)] backdrop-blur-xl transition-colors duration-300"
    >
      <button type="button" onClick={openNotifications} aria-label="Open notifications" aria-expanded={isNotificationsOpen} className="relative grid size-12 place-items-center rounded-full border border-[var(--control-border)] bg-[var(--control-surface)] text-[var(--control-text)] transition duration-200 hover:scale-105 hover:bg-sky-400/10 focus:outline-none focus:ring-2 focus:ring-cyan-300/70">
        <Bell className="size-5" />
        {unreadCount > 0 && <span className="absolute right-2 top-2 size-2.5 rounded-full border-2 border-[#071224] bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.9)]" />}
      </button>

      <button type="button" onClick={toggleListening} disabled={!isSupported} aria-label={isListening ? "Stop voice listening" : "Start voice listening"} aria-pressed={isListening} title={isSupported ? transcript || "Voice input" : "Speech recognition is not supported by this browser"} className={`relative grid size-12 place-items-center rounded-full border text-[var(--control-text)] transition duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-300/70 disabled:cursor-not-allowed disabled:opacity-45 ${isListening ? "border-cyan-300/70 bg-cyan-400/15 shadow-[0_0_0_5px_rgba(34,211,238,0.1),0_0_26px_rgba(34,211,238,0.72)] animate-pulse" : "border-[var(--control-border)] bg-[var(--control-surface)] hover:bg-sky-400/10"}`}>
        <Mic className="size-5" />
      </button>

      <button type="button" onClick={changeTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} aria-pressed={theme === "dark"} className="grid size-12 place-items-center rounded-full border border-[var(--control-border)] bg-[var(--control-surface)] text-[var(--control-text)] transition duration-200 hover:scale-105 hover:bg-sky-400/10 focus:outline-none focus:ring-2 focus:ring-cyan-300/70">
        <Moon className="size-5" />
      </button>

      <button type="button" onClick={() => { setIsProfileOpen((open) => !open); setIsNotificationsOpen(false); }} aria-label="Open profile menu" aria-expanded={isProfileOpen} className={`grid size-12 place-items-center rounded-full bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 text-white transition duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-200/80 ${isProfileOpen ? "shadow-[0_0_24px_rgba(59,130,246,0.85)]" : "shadow-[0_0_16px_rgba(59,130,246,0.38)]"}`}>
        <User className="size-5" />
      </button>

      {isNotificationsOpen && (
        <div className="absolute right-14 top-[calc(100%+0.75rem)] w-80 overflow-hidden rounded-2xl border border-[var(--control-border)] bg-[var(--control-panel)] p-2 text-[var(--control-text)] shadow-2xl backdrop-blur-xl">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">Notifications</p>
          {notifications.map((notification) => <div key={notification.id} className="rounded-xl px-3 py-2.5 transition hover:bg-sky-400/10"><p className="text-sm font-medium">{notification.title}</p><p className="mt-0.5 text-xs text-[var(--control-muted)]">{notification.detail}</p></div>)}
        </div>
      )}

      {isProfileOpen && (
        <div className="absolute right-0 top-[calc(100%+0.75rem)] w-48 rounded-2xl border border-[var(--control-border)] bg-[var(--control-panel)] p-2 text-[var(--control-text)] shadow-2xl backdrop-blur-xl">
          {[{ label: "Profile", icon: User }, { label: "Settings", icon: Settings }, { label: "Logout", icon: LogOut }].map(({ label, icon: Icon }) => <button key={label} type="button" name={label.toLowerCase()} onClick={handleProfileAction} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-sky-400/10"><Icon className="size-4 text-cyan-500" />{label}</button>)}
        </div>
      )}
    </div>
  );
}
