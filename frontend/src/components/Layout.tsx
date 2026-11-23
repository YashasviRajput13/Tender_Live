import React, { useEffect, useState } from 'react';
import { Bell, Briefcase, Building2, LayoutDashboard, LogOut, Menu, Search, Upload, User, X } from 'lucide-react';
import { Notification } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: { email: string; role: string; full_name?: string } | null;
  notifications: Notification[];
  onLogout: () => void;
  onMarkNotificationsRead: () => void;
  onMarkNotificationRead?: (id: number) => void;
}

export default function Layout({ children, activeTab, setActiveTab, currentUser, notifications, onLogout, onMarkNotificationsRead, onMarkNotificationRead }: LayoutProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen(value => !value);
      }
      if (event.key === 'Escape') {
        setCommandOpen(false);
        setNotificationsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { id: 'dashboard', label: 'Intelligence Hub', icon: LayoutDashboard },
    { id: 'tenders', label: 'Tender Explorer', icon: Briefcase },
    { id: 'upload', label: 'Document Analyzer', icon: Upload },
    { id: 'company', label: 'Company Profile', icon: Building2 },
  ];

  const chooseTab = (id: string) => {
    setActiveTab(id);
    setMenuOpen(false);
    setCommandOpen(false);
  };

  const unread = notifications.filter(notification => !notification.is_read).length;

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#172033]">
      <header className="sticky top-0 z-40 h-16 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-full max-w-[1600px] items-center gap-4 px-4 lg:px-6">
          <button onClick={() => chooseTab('dashboard')} className="flex shrink-0 items-center gap-2.5" aria-label="TenderLive Intelligence Hub">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#111827] text-xs font-extrabold text-[#D4AF4A]">TL</span>
            <span className="hidden sm:block text-left">
              <span className="block font-['Manrope'] text-sm font-extrabold leading-none">TenderLive</span>
              <span className="mt-1 block text-[8px] font-bold uppercase tracking-[0.2em] text-[#B18A32]">Enterprise AI</span>
            </span>
          </button>

          <nav className="hidden h-full items-stretch gap-1 lg:flex" aria-label="Application navigation">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => chooseTab(id)}
                className={`relative flex items-center gap-2 px-3 text-sm font-bold transition ${activeTab === id ? 'text-[#172033]' : 'text-slate-500 hover:text-[#172033]'}`}
              >
                <Icon className={`h-4 w-4 ${activeTab === id ? 'text-[#B18A32]' : ''}`} />
                {label}
                {activeTab === id && <span className="absolute inset-x-3 bottom-0 h-0.5 bg-[#D4AF4A]" />}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => setCommandOpen(true)} className="hidden h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-500 md:flex" aria-label="Open command palette">
              <Search className="h-3.5 w-3.5" /><span>Search</span><kbd className="ml-3 rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[9px]">Ctrl K</kbd>
            </button>
            <div className="relative">
              <button onClick={() => setNotificationsOpen(value => !value)} className="relative grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50" aria-label="Notifications">
                <Bell className="h-4 w-4" />
                {unread > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#D4AF4A]" />}
              </button>
              {notificationsOpen && (
                <>
                  <button className="fixed inset-0 z-40 cursor-default" onClick={() => setNotificationsOpen(false)} aria-label="Close notifications" />
                  <div className="absolute right-0 z-50 mt-2 w-[min(360px,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-white shadow-xl">
                    <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3"><span className="text-xs font-extrabold uppercase tracking-wider">Notifications</span><button onClick={onMarkNotificationsRead} className="text-xs font-bold text-[#A07840]">Mark all read</button></div>
                    <div className="max-h-80 overflow-y-auto p-2">
                      {notifications.length === 0 ? <p className="px-3 py-8 text-center text-xs text-slate-400">No notifications</p> : notifications.slice(0,12).map(notification => (
                        <button key={notification.id} onClick={() => onMarkNotificationRead?.(notification.id)} className={`w-full rounded-lg border px-3 py-2.5 text-left ${notification.is_read ? 'border-transparent' : 'border-[#D4AF4A]/25 bg-[#D4AF4A]/5'}`}>
                          <span className="block text-xs font-bold">{notification.title}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{notification.message}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className="hidden items-center gap-2 border-l border-slate-200 pl-3 sm:flex">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100"><User className="h-4 w-4 text-slate-600"/></span>
              <div className="hidden max-w-36 xl:block"><div className="truncate text-xs font-bold">{currentUser?.full_name || currentUser?.email || 'TenderLive User'}</div><div className="text-[10px] text-slate-400">{currentUser?.role || 'User'}</div></div>
              <button onClick={onLogout} className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-red-500" aria-label="Sign out"><LogOut className="h-4 w-4"/></button>
            </div>
            <button onClick={() => setMenuOpen(value => !value)} className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 lg:hidden" aria-label="Toggle navigation">{menuOpen ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}</button>
          </div>
        </div>
        {menuOpen && <nav className="border-t border-slate-200 bg-white p-3 lg:hidden">{navItems.map(({id,label,icon:Icon}) => <button key={id} onClick={()=>chooseTab(id)} className={`flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-bold ${activeTab===id?'bg-slate-100 text-[#172033]':'text-slate-500'}`}><Icon className="h-4 w-4"/>{label}</button>)}</nav>}
      </header>

      {commandOpen && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/25 px-4 pt-[12vh] backdrop-blur-sm" role="dialog" aria-modal="true">
          <button className="absolute inset-0" onClick={()=>setCommandOpen(false)} aria-label="Close command palette"/>
          <div className="relative w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center gap-3 border-b border-slate-200 px-4"><Search className="h-4 w-4 text-slate-400"/><input autoFocus placeholder="Jump to a workspace..." className="h-14 flex-1 outline-none text-sm"/><button onClick={()=>setCommandOpen(false)} className="rounded border border-slate-200 px-2 py-1 font-mono text-[10px] text-slate-400">ESC</button></div>
            <div className="p-2">{navItems.map(({id,label,icon:Icon})=><button key={id} onClick={()=>chooseTab(id)} className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-bold hover:bg-slate-50"><Icon className="h-4 w-4 text-[#B18A32]"/>{label}</button>)}</div>
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-[1600px] flex-1">{children}</main>
    </div>
  );
}
