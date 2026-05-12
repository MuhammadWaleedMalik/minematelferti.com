"use client";

import Link from 'next/link';
import { Search, Menu, ChevronDown, Bell, LogOut, User as UserIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        if (data.authenticated) {
          setUser(data.user);
          fetchNotifications();
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/notifications');
      const data = await res.json();
      if (data.notifications) {
        setNotifications(data.notifications);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    window.alert("Logged out successfully");
    router.push('/login');
    router.refresh();
  };

  const markNotificationsRead = async () => {
    if (notifications.some(n => !n.isRead)) {
      await fetch('/api/notifications/read', { method: 'POST' });
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    }
    setShowNotifications(!showNotifications);
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 flex flex-col ${isScrolled ? 'bg-[#1a0b2e]/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
    >
      {/* Top Navigation Strip */}
      <div className={`w-full border-b border-white/10 transition-all duration-300 ${isScrolled ? 'hidden' : 'bg-[#0a0414] block'}`}>
        <div className="max-w-[1400px] mx-auto px-6 h-10 flex items-center justify-end gap-6 hidden md:flex">
          <Link href="/about" className="text-white/70 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors">About Us</Link>
          <Link href="/press" className="text-white/70 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors">Press & Media</Link>
          <Link href="/careers" className="text-white/70 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors">Careers</Link>
          <div className="flex items-center gap-4 border-l border-white/10 pl-6 ml-2">
            {user ? (
              <>
                {/* Notifications */}
                <div className="relative">
                  <button onClick={markNotificationsRead} className="relative text-white/70 hover:text-white transition-colors flex items-center">
                    <Bell size={14} />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-red-500 rounded-full flex items-center justify-center text-[8px] font-bold text-white border border-[#0a0414]">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  {showNotifications && (
                    <div className="absolute right-0 top-full mt-2 w-72 bg-[#1a0b2e] border border-white/10 rounded-xl shadow-2xl p-4 flex flex-col gap-3 z-50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-white">Notifications</span>
                      </div>
                      {notifications.length === 0 ? (
                        <div className="text-xs text-white/50 text-center py-4">No notifications</div>
                      ) : (
                        notifications.slice(0, 5).map((n, i) => (
                          <div key={i} className={`text-sm ${n.isRead ? 'text-white/60' : 'text-white font-semibold'}`}>
                            <p className="text-xs">{n.title}</p>
                            <p className="text-[10px] text-white/40 mt-1">{n.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>

                {/* Username & Logout */}
                <span className="flex items-center gap-2 text-white text-xs font-semibold uppercase tracking-wider">
                  <UserIcon size={14} className="text-purple-400" />
                  {user.name}
                </span>
                <button onClick={handleLogout} className="flex items-center gap-1 text-white/70 hover:text-red-400 text-xs font-semibold uppercase tracking-wider transition-colors">
                  <LogOut size={12} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="flex items-center gap-2 text-white/70 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors">
                  <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center overflow-hidden">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 translate-y-[1px]"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  </span>
                  Login
                </Link>
                <Link href="/signup" className="text-white/70 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex items-center justify-between px-6 h-20 max-w-[1400px] mx-auto w-full">
        <div className="flex items-center gap-12">
          {/* Boxed Logo Style */}
          <Link href="/" className="flex items-center justify-center w-16 h-16 border-2 border-white rounded-md hover:bg-white/10 transition-all">
            <span className="text-white font-black text-2xl tracking-tighter leading-none text-center">
              MF
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <NavItem label="Data" href="/data" />
            <NavItem label="Insight" href="/insight" />
            <NavItem label="Strategy" href="/strategy" />
            <NavItem label="Communities" href="/communities" />
            <NavItem label="Solutions" href="/solutions" />
            <NavItem label="Commodities" href="/commodities" />
            <NavItem label="Blog" href="/blog" />
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* Pill-shaped Search Bar */}
          <div className="hidden md:flex items-center bg-[#2d1b4d]/40 border border-white/20 rounded-full px-4 py-2 w-64 group hover:bg-[#2d1b4d]/60 transition-all">
            <Search size={18} className="text-white/60 group-hover:text-white transition-colors" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent border-none focus:ring-0 text-white text-sm w-full ml-2 placeholder:text-white/40"
            />
          </div>

          <Link
            href="/contact"
            className="hidden md:block px-4 py-3 bg-white hover:bg-gray-100 text-[#1a0b2e] text-sm font-bold rounded-lg transition-all shadow-xl"
          >
            Get in Touch
          </Link>

          <button className="lg:hidden p-2 text-white hover:bg-white/10 rounded-full transition-colors">
            <Menu size={28} />
          </button>
        </div>
      </nav>
    </header>
  );
};

const NavItem = ({ label, href }: { label: string; href: string }) => (
  <div className="group relative">
    <Link
      href={href}
      className="text-white font-bold text-[15px] uppercase tracking-wide hover:text-white/70 transition-colors flex items-center gap-1"
    >
      {label}
      <ChevronDown size={14} className="opacity-50 group-hover:rotate-180 transition-transform" />
    </Link>
    {/* Dropdown Indicator Line */}
    <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></div>
  </div>
);



