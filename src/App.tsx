import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Users, 
  Settings as SettingsIcon,
  Bell,
  ArrowLeft,
  Search,
  Utensils,
  Dumbbell,
  BookOpen,
  Compass,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Link as LinkIcon,
  Mail,
  X,
  Plus,
  Send,
  TriangleAlert,
  Wallet,
  Check,
  RefreshCw,
  Zap,
  MessageSquare,
  Unlink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Types ---

type Page = 'dashboard' | 'activity' | 'groups' | 'settings';

// --- Components ---

const BottomNav = ({ activePage, setActivePage }: { activePage: Page, setActivePage: (p: Page) => void }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'activity', label: 'Activity', icon: PlusCircle },
    { id: 'groups', label: 'Groups', icon: Users },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/70 backdrop-blur-xl rounded-t-[1.5rem] shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => {
        const isActive = activePage === item.id;
        const Icon = item.icon;
        
        return (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={cn(
              "flex flex-col items-center justify-center px-4 py-2 transition-all duration-300",
              isActive 
                ? "bg-primary text-white rounded-full translate-y-[-4px] scale-110 shadow-lg" 
                : "text-on-background/50 hover:text-primary"
            )}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="font-body font-semibold text-[10px] uppercase tracking-wider mt-1">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

const Header = ({ title, showBack = false, onBack }: { title: string, showBack?: boolean, onBack?: () => void }) => {
  return (
    <header className="sticky top-0 z-50 flex justify-between items-center w-full px-6 py-4 bg-surface-container-low/80 backdrop-blur-md">
      <div className="flex items-center gap-4">
        {showBack && (
          <button onClick={onBack} className="text-primary active:scale-95 transition-transform">
            <ArrowLeft size={24} />
          </button>
        )}
        <h1 className="font-headline font-bold tracking-tight text-on-surface text-xl">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="text-primary hover:opacity-80 transition-opacity relative">
          <Bell size={24} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-tertiary rounded-full border-2 border-surface-container-low"></span>
        </button>
        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden ring-2 ring-primary/10">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBehjlP31EHSxqQ-efsIB0ZO2V0v6Ytj16846KOgZzs80P2d_Lmota084UFSqLJmDXGBKzBMUH6BwsfgI4j3ZxdkF4LMoQYfKMNLaHNY7QIJ9e74JH4OcAX5JboP30om7VJMhVLvh1GxW1_AH21OxlQlFEqVRbIwfIvKocfFTMtp_zNC51NZMrmMFvVsQMjRCRYTjh8Af03DVgh8MHV5SKynu6QHIxpplTP0_29toNc6c0ULTYEgk3su0Pmsee-Oqk_EaYMHQH1vYY" 
            alt="Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
};

// --- Pages ---

const DashboardPage = ({ onNewActivity }: { onNewActivity: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-10 pb-10"
    >
      <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="font-label text-xs font-bold uppercase tracking-widest text-tertiary mb-3 block">Your Academic Life</span>
            <h2 className="font-headline text-5xl font-extrabold tracking-tighter text-on-surface leading-none">
              Pulse of the <br /> <span className="text-primary italic">Semester</span>
            </h2>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={onNewActivity}
              className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-4 rounded-full font-label font-semibold flex items-center gap-2 shadow-lg shadow-primary/20 hover:opacity-90 active:scale-95 transition-all"
            >
              <Plus size={20} />
              New Activity
            </button>
            <button className="bg-secondary-container text-on-secondary-container px-6 py-4 rounded-full font-label font-semibold flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all">
              <RefreshCw size={20} />
              Profile Sync
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-6">
        {/* Main Card */}
        <div className="col-span-12 lg:col-span-8 group">
          <div className="relative overflow-hidden rounded-[2rem] bg-surface-container-low p-8 h-full min-h-[400px] flex flex-col justify-between transition-all hover:shadow-xl">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7vjSF3qMTSc16fuwMyRxq1XWRu0M-aJxOHE8atq73OT7pmUBI4djzmDkYjehhYl-xIaT17O5Nv_4j4zoRRdqCz_LsnOe9DJ4d9vY3r88IozoPpW1nJYhY3_EaF13lVeLaVaoXREWlydFYr3SZgzCwVo-nf3PHafqRuXx70wqo9rAx-L9JSiQpvWS-ZyL5P2pNSdj__XbV-vFTeTtvaHOaNiJBMmCL1qhzkvjQhUdbRXNz2R074FIcLmsyOW_4c-c8R_kFhlpTe4s" 
                alt="Gym" 
                className="w-full h-full object-cover rounded-bl-[4rem]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-primary text-on-primary px-4 py-1 rounded-full text-xs font-bold font-label uppercase tracking-widest">Active Today</span>
                <span className="text-on-surface-variant font-label text-sm font-semibold">4:00 PM • Campus Fitness</span>
              </div>
              <h3 className="font-headline text-4xl font-extrabold text-on-surface max-w-md leading-tight mb-4">Strength & High-Energy Training</h3>
              <p className="text-on-surface-variant font-body max-w-sm mb-8">Weekly group session focused on functional strength and endurance with the Athletics Club.</p>
            </div>
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-surface-container-low overflow-hidden">
                    <img 
                      src={`https://picsum.photos/seed/user${i}/100/100`} 
                      alt="User" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-2 border-surface-container-low overflow-hidden bg-primary-container flex items-center justify-center text-on-primary-container font-bold text-xs">
                  +12
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full backdrop-blur-sm">
                  <LinkIcon size={16} className="text-[#06C755]" />
                  <span className="text-xs font-bold text-on-surface uppercase tracking-tighter">LINE Sync Active</span>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg">
                  <ArrowLeft className="rotate-180" size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Side Card */}
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <div className="bg-white/70 backdrop-blur-xl rounded-[2rem] p-8 h-full border border-outline-variant/10 shadow-xl shadow-on-surface/5 flex flex-col hover:shadow-2xl transition-all">
            <div className="w-14 h-14 rounded-2xl bg-secondary-container flex items-center justify-center mb-6">
              <BookOpen size={28} className="text-on-secondary-container" />
            </div>
            <span className="font-label text-xs font-bold text-secondary uppercase tracking-widest mb-2">Tomorrow • 10:00 AM</span>
            <h4 className="font-headline text-2xl font-bold text-on-surface mb-4 leading-tight">Advanced Theory Research Group</h4>
            <p className="text-on-surface-variant text-sm mb-6 flex-grow">Library Floor 3, Room 402. Deep dive into cognitive behavioral patterns.</p>
            <div className="flex items-center gap-3 pt-6 border-t border-outline-variant/10">
              <div className="flex -space-x-2">
                {[4, 5].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                    <img 
                      src={`https://picsum.photos/seed/user${i}/100/100`} 
                      alt="User" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">+4 Members</span>
              <div className="ml-auto">
                <LinkIcon size={16} className="text-secondary opacity-50" />
              </div>
            </div>
          </div>
        </div>

        {/* Trip Card */}
        <div className="col-span-12 md:col-span-6 lg:col-span-5">
          <div className="relative group overflow-hidden rounded-[2rem] h-[320px] shadow-lg">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZbbRUD6etwlTUXHpmP7MrrM_JSSBlXWtwr2GNU3yFv5cQS9VmqsvgF0_lbWZ0iFVFi-ZPIL6uVOZKhOxpzFGgxvJUHx5_-2YJOxrFn8OyZ0WoBspAS9dvIHPiu3e7knr6d0TOzbhdY2CXwGKUvOcz7WmBaW7gA8kmI2gh5E37grWGxGM15u-fwi2BHz16yK85iKQP2s0Etr1rrDWA_2h2Of6KBmfB6AjxgIyBN125YnJixM3XJEcMIQFVYAX011ZA1KFmVGxYJhM" 
              alt="Trip" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-tertiary text-white px-3 py-1 rounded-full text-[10px] font-bold font-label uppercase tracking-widest">Weekend Escape</span>
                <span className="text-white/80 text-xs font-semibold">Saturday, Nov 12</span>
              </div>
              <h4 className="font-headline text-3xl font-extrabold text-white mb-2">Mountain Retreat & Chill</h4>
              <div className="flex items-center justify-between">
                <p className="text-white/70 text-sm">24 attending • 2 slots left</p>
                <MapPin size={20} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Budget Card */}
        <div className="col-span-12 lg:col-span-7">
          <div className="bg-surface-container p-8 rounded-[2rem] flex flex-col md:flex-row gap-8 items-center justify-between border border-primary/5 shadow-sm">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-3xl bg-white flex items-center justify-center rotate-3 shadow-lg">
                  <Wallet size={40} className="text-primary" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white border-4 border-surface-container">
                  <Check size={20} />
                </div>
              </div>
              <div>
                <h5 className="font-headline text-xl font-bold text-on-surface mb-1">Activity Budget</h5>
                <p className="text-on-surface-variant text-sm max-w-xs">You've reached 85% of your social budget for this month. Sync with LINE Pay to update.</p>
              </div>
            </div>
            <button className="w-full md:w-auto px-10 py-4 bg-on-surface text-background rounded-full font-label font-bold text-sm tracking-wide hover:bg-primary transition-colors active:scale-95">
              Re-Sync Financials
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const CreateActivityPage = ({ onBack }: { onBack: () => void }) => {
  const categories = [
    { id: 'meal', label: 'Meal', icon: Utensils, active: true },
    { id: 'gym', label: 'Gym', icon: Dumbbell, active: false },
    { id: 'study', label: 'Study', icon: BookOpen, active: false },
    { id: 'trip', label: 'Trip', icon: Compass, active: false },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-10 pb-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-8 space-y-10">
          <header>
            <span className="font-label text-sm font-bold text-tertiary uppercase tracking-widest">Plan something great</span>
            <h2 className="font-headline text-5xl font-extrabold text-on-surface tracking-tighter mt-2 leading-none">Create Event</h2>
          </header>

          <div className="space-y-8">
            <div className="group">
              <label className="block font-headline font-bold text-on-surface-variant mb-3 px-1">What's the plan?</label>
              <input 
                className="w-full bg-surface-container-low border-none rounded-xl px-6 py-5 text-xl font-headline font-medium focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all placeholder:text-on-surface-variant/40" 
                placeholder="e.g., Group Lunch at The Quad" 
                type="text"
              />
            </div>

            <div>
              <label className="block font-headline font-bold text-on-surface-variant mb-4 px-1">Pick a Category</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((cat) => (
                  <button 
                    key={cat.id}
                    className={cn(
                      "flex flex-col items-center justify-center gap-3 p-6 rounded-2xl transition-all",
                      cat.active 
                        ? "bg-primary text-white shadow-xl scale-105" 
                        : "bg-surface-container-lowest text-on-surface-variant hover:bg-secondary-container/20"
                    )}
                  >
                    <cat.icon size={32} />
                    <span className="font-label text-xs font-bold uppercase tracking-widest">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 bg-surface-container-low rounded-2xl p-6 relative overflow-hidden">
                <label className="block font-headline font-bold text-sm text-on-surface-variant mb-2">Date</label>
                <div className="flex items-center gap-3">
                  <CalendarIcon size={20} className="text-primary" />
                  <input className="bg-transparent border-none p-0 font-headline font-semibold text-lg focus:ring-0" type="text" defaultValue="Oct 24, 2023"/>
                </div>
                <CalendarIcon size={80} className="absolute -right-4 -bottom-4 opacity-5" />
              </div>
              <div className="flex-1 bg-surface-container-low rounded-2xl p-6 relative overflow-hidden">
                <label className="block font-headline font-bold text-sm text-on-surface-variant mb-2">Time</label>
                <div className="flex items-center gap-3">
                  <Clock size={20} className="text-primary" />
                  <input className="bg-transparent border-none p-0 font-headline font-semibold text-lg focus:ring-0" type="text" defaultValue="12:30 PM"/>
                </div>
                <Clock size={80} className="absolute -right-4 -bottom-4 opacity-5" />
              </div>
            </div>

            <div className="bg-surface-container-low rounded-3xl p-1 overflow-hidden shadow-sm">
              <div className="p-6">
                <label className="block font-headline font-bold text-on-surface-variant mb-3">Location</label>
                <div className="flex items-center gap-3 bg-surface-container-lowest rounded-xl px-4 py-3 shadow-sm">
                  <MapPin size={20} className="text-primary" />
                  <input className="flex-1 bg-transparent border-none focus:ring-0 font-medium" placeholder="Search for a place..." type="text"/>
                </div>
              </div>
              <div className="h-48 w-full bg-surface-dim relative group cursor-pointer">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyr1D4zGHJa1VLzb7OPDC77ixN7srxSL906UuOKV2Fbz9hUmrH4lOf42Tl8C1SyXBdU8XI5-lc8JMc-lzD89MRkTGEUlSH08CeRVgC5iVWCw1uaRjG38OCOdWQ504vBgW693Zxk4Na-Y27FApBo-Rnckls9sEkLH5U4W1RL9AdBmCwSN4Vu4J2fIudIgqtV6Koj9kzLOXi4D84TgY6z85kFlopGfdASkmxOphjle4KZkMTP2xH4dXkVR-MYY3wjja1G7Al2ygwuAg" 
                  alt="Map" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors"></div>
              </div>
            </div>
          </div>
        </div>

        <aside className="md:col-span-4 space-y-8">
          <div className="bg-white/70 backdrop-blur-xl rounded-[2rem] p-8 border border-outline-variant/10 shadow-xl">
            <h3 className="font-headline text-2xl font-bold mb-6">Participants</h3>
            <div className="relative mb-8">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
              <input className="w-full bg-surface-container rounded-full pl-12 pr-6 py-4 border-none focus:ring-2 focus:ring-primary/20" placeholder="LINE ID or Email" type="text"/>
            </div>
            <div className="flex gap-3 mb-8">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#06C755] text-white rounded-xl font-bold text-xs uppercase tracking-tighter active:scale-95 transition-all">
                <LinkIcon size={16} /> LINE
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-surface-container-high text-on-surface rounded-xl font-bold text-xs uppercase tracking-tighter active:scale-95 transition-all">
                <Mail size={16} /> Email
              </button>
            </div>
            <div className="space-y-6">
              {[
                { name: 'Alex Morgan', handle: '@alex_m_study' },
                { name: 'Sarah Chen', handle: 'LINE Integrated' }
              ].map((user, i) => (
                <div key={i} className="flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full ring-2 ring-background ring-offset-2 overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i+10}/100/100`} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="font-bold text-on-surface leading-none">{user.name}</p>
                      <p className="text-xs text-on-surface-variant mt-1">{user.handle}</p>
                    </div>
                  </div>
                  <button className="text-error opacity-0 group-hover:opacity-100 transition-opacity">
                    <X size={20} />
                  </button>
                </div>
              ))}
              <button className="w-full flex items-center justify-center gap-3 p-4 rounded-xl border-2 border-dashed border-outline-variant hover:border-primary hover:text-primary transition-all text-outline-variant font-bold">
                <Plus size={20} />
                <span>Add More</span>
              </button>
            </div>
          </div>
          <button 
            onClick={onBack}
            className="w-full py-6 rounded-full bg-gradient-to-br from-primary to-primary-container text-white font-headline font-extrabold text-xl shadow-[0_20px_40px_rgba(8,70,237,0.3)] hover:translate-y-[-2px] transition-all active:scale-95"
          >
            Launch Activity
          </button>
        </aside>
      </div>
    </motion.div>
  );
};

const GroupsPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="space-y-8 pb-10"
    >
      <section className="relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 bg-white p-8 rounded-[2rem] shadow-sm relative overflow-hidden border border-outline-variant/10">
            <div className="absolute top-0 right-0 p-6">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-tertiary/10 text-tertiary text-xs font-bold font-label uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></span> Live
              </span>
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-headline font-extrabold tracking-tight leading-tight">Gym Session</h2>
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <Clock size={20} className="text-primary" />
                  <span className="font-medium">17:30 - 19:00</span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <MapPin size={20} className="text-primary" />
                  <span className="font-medium">Peak Performance Hub</span>
                </div>
              </div>
            </div>
          </div>
          <div className="md:col-span-5 bg-primary-container p-8 rounded-[2rem] flex flex-col justify-between text-on-primary-container shadow-lg">
            <div className="space-y-1">
              <p className="font-label uppercase text-[10px] tracking-widest opacity-80">Next Sync</p>
              <p className="text-2xl font-headline font-bold">15 Minutes</p>
            </div>
            <div className="pt-6">
              <div className="h-1.5 w-full bg-on-primary-container/10 rounded-full overflow-hidden">
                <div className="h-full bg-on-primary-container w-2/3 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-baseline justify-between px-2">
          <h3 className="text-2xl font-headline font-bold tracking-tight">Active Squad</h3>
          <span className="text-sm font-label font-semibold text-primary">8 Participants</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'Elena Ross', status: 'Confirmed', active: true },
            { name: 'Marcus Chen', status: 'Pending', active: false },
            { name: 'Julian V.', status: 'Confirmed', active: true },
            { name: 'Sara Kim', status: 'Confirmed', active: true }
          ].map((member, i) => (
            <div key={i} className="bg-white/70 backdrop-blur-xl p-4 rounded-xl border border-outline-variant/10 flex items-center gap-4 shadow-sm hover:shadow-md transition-all">
              <div className="relative">
                <img 
                  src={`https://picsum.photos/seed/member${i+20}/100/100`} 
                  alt="Member" 
                  className={cn("w-12 h-12 rounded-full object-cover ring-2", member.active ? "ring-secondary-container" : "ring-surface-container")}
                  referrerPolicy="no-referrer"
                />
                <div className={cn(
                  "absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white",
                  member.active ? "bg-secondary" : "bg-outline-variant"
                )}>
                  {member.active ? <Check size={8} className="text-white" strokeWidth={4} /> : <Clock size={8} className="text-white" strokeWidth={4} />}
                </div>
              </div>
              <div>
                <p className="font-bold text-sm">{member.name}</p>
                <p className={cn("text-xs font-medium", member.active ? "text-secondary" : "text-on-surface-variant")}>{member.status}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-surface-container-low rounded-[2rem] overflow-hidden flex flex-col h-[400px] shadow-sm border border-outline-variant/5">
          <div className="px-6 py-4 bg-white/50 border-b border-outline-variant/5 flex justify-between items-center">
            <span className="font-headline font-bold">Coordination Chat</span>
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
          </div>
          <div className="flex-1 p-6 space-y-4 overflow-y-auto">
            <div className="flex gap-3 max-w-[80%]">
              <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                <img src="https://picsum.photos/seed/chat1/100/100" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm">
                <p className="text-sm">I'm bringing the resistance bands! Anyone else need some?</p>
              </div>
            </div>
            <div className="flex flex-row-reverse gap-3 max-w-[80%] ml-auto">
              <div className="bg-primary text-on-primary p-3 rounded-2xl rounded-tr-none shadow-md">
                <p className="text-sm">Perfect. I'll handle the playlist. See you all at 17:30!</p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-white">
            <div className="flex items-center gap-3 bg-surface-container-low rounded-full px-4 py-2">
              <input className="bg-transparent border-none focus:ring-0 text-sm flex-1 placeholder:text-outline" placeholder="Type a message..." type="text"/>
              <button className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white active:scale-90 transition-transform">
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="bg-gradient-to-br from-primary to-primary-container p-6 rounded-[2rem] text-on-primary-container shadow-lg shadow-primary/20">
            <div className="flex items-center justify-between mb-6">
              <RefreshCw size={32} />
              <div className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold tracking-tighter uppercase">LINE Integration</div>
            </div>
            <h4 className="text-xl font-headline font-bold mb-2">Sync Updates</h4>
            <p className="text-sm opacity-90 mb-6 leading-relaxed">Instantly push schedule changes and confirmed members to your group's LINE account.</p>
            <button className="w-full py-4 bg-white text-primary font-bold rounded-full hover:bg-secondary-container hover:text-on-secondary-container transition-all flex items-center justify-center gap-2 group active:scale-95">
              <LinkIcon size={18} className="group-hover:rotate-180 transition-transform duration-500" />
              Sync to LINE
            </button>
          </div>
          <div className="bg-tertiary-container/20 p-6 rounded-[2rem] border border-tertiary-container/30 flex items-start gap-3">
            <TriangleAlert size={24} className="text-tertiary shrink-0" />
            <div>
              <p className="text-xs font-bold font-label uppercase tracking-wider text-tertiary">Urgent Notice</p>
              <p className="mt-1 text-sm font-medium text-on-tertiary-container">Shower facilities are currently under maintenance.</p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const SettingsPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10"
    >
      <aside className="hidden md:block md:col-span-3">
        <nav className="bg-white rounded-xl p-6 space-y-2 shadow-sm border border-outline-variant/10">
          <div className="mb-8 pl-2">
            <h2 className="font-headline font-black text-primary text-xl">Integrations</h2>
            <p className="text-on-surface-variant text-sm mt-1">Academic Socialite</p>
          </div>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-on-surface/70 hover:bg-surface-container-low hover:pl-5 transition-all duration-300 rounded-xl">
            <CalendarIcon size={20} />
            <span className="font-headline font-medium">My Schedule</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary font-bold rounded-xl hover:pl-5 transition-all duration-300">
            <LinkIcon size={20} />
            <span className="font-headline font-medium">LINE Sync</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-on-surface/70 hover:bg-surface-container-low hover:pl-5 transition-all duration-300 rounded-xl">
            <Mail size={20} />
            <span className="font-headline font-medium">Email Integration</span>
          </button>
        </nav>
      </aside>

      <section className="md:col-span-9 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-surface-container-low p-8 rounded-[2rem] relative overflow-hidden shadow-sm">
            <div className="relative z-10">
              <span className="font-label text-[11px] uppercase tracking-[0.2em] text-tertiary font-bold mb-4 block">Optimization Engine</span>
              <h2 className="font-headline text-4xl font-bold text-on-surface tracking-tight leading-tight mb-4">Zero Friction.<br/>Zero No-Shows.</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed max-w-md">
                Syncing your calendars eliminates scheduling conflicts automatically. By integrating your platforms, we reduce meeting cancellations by up to 85%.
              </p>
            </div>
            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-secondary-container/20 rounded-full blur-3xl"></div>
          </div>
          <div className="bg-primary text-white p-8 rounded-[2rem] flex flex-col justify-between shadow-lg">
            <Zap size={40} fill="white" />
            <div>
              <p className="text-white/80 font-medium mb-1">Total Savings</p>
              <p className="text-3xl font-headline font-extrabold tracking-tighter">12h / Week</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-on-surface/5 group transition-all duration-300 hover:translate-y-[-4px] border border-outline-variant/10">
            <div className="flex justify-between items-start mb-10">
              <div className="w-16 h-16 bg-[#06C755] rounded-2xl flex items-center justify-center text-white shadow-lg">
                <MessageSquare size={32} fill="white" />
              </div>
              <div className="w-14 h-8 bg-primary rounded-full relative p-1 cursor-pointer">
                <div className="w-6 h-6 bg-white rounded-full absolute right-1"></div>
              </div>
            </div>
            <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">LINE Integration</h3>
            <p className="text-on-surface-variant text-sm mb-8">Real-time schedule synchronization and group notifications.</p>
            <div className="bg-surface-container-low rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full ring-2 ring-white overflow-hidden">
                <img src="https://picsum.photos/seed/alex/100/100" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <p className="font-headline font-bold text-on-surface text-sm">Alex Rivera</p>
                <p className="text-secondary font-medium text-xs flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  Connected via LINE
                </p>
              </div>
              <button className="ml-auto text-on-surface-variant hover:text-error transition-colors">
                <Unlink size={20} />
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-on-surface/5 group transition-all duration-300 hover:translate-y-[-4px] border border-outline-variant/10">
            <div className="flex justify-between items-start mb-10">
              <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center text-primary shadow-lg">
                <Mail size={32} />
              </div>
              <div className="w-14 h-8 bg-surface-container-high rounded-full relative p-1 cursor-pointer">
                <div className="w-6 h-6 bg-white rounded-full absolute left-1"></div>
              </div>
            </div>
            <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">Email Syncing</h3>
            <p className="text-on-surface-variant text-sm mb-8">Import academic deadlines and events directly from Outlook/Gmail.</p>
            <button className="w-full py-4 rounded-xl border-2 border-dashed border-outline-variant text-on-surface-variant font-bold text-sm hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2">
              <Plus size={20} />
              Link New Email
            </button>
          </div>
        </div>

        <div className="bg-surface-container-low/50 rounded-[2.5rem] p-8 md:p-12 border border-outline-variant/5">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
            <div>
              <h3 className="font-headline text-3xl font-bold text-on-surface tracking-tight">Active Group Sync</h3>
              <p className="text-on-surface-variant mt-2">Managing sync permissions for 4 academic societies.</p>
            </div>
            <button className="bg-secondary-container text-on-secondary-container px-6 py-3 rounded-full font-headline font-bold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity shadow-sm">
              <Users size={18} />
              Add Member
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { id: 'DS', name: 'Design Society', desc: 'Weekly Workshop Sync', color: 'bg-[#f2efff]', text: 'text-primary' },
              { id: 'BE', name: 'Biz Ethicists', desc: 'Seminar Notifications', color: 'bg-[#ffefeb]', text: 'text-tertiary' },
              { id: 'ML', name: 'ML Lab', desc: 'Live Syncing', color: 'bg-primary/10', text: 'text-primary', live: true }
            ].map((group) => (
              <div key={group.id} className={cn("bg-white p-6 rounded-3xl group shadow-sm hover:shadow-md transition-all", group.live && "border-2 border-primary/20")}>
                <div className={cn("w-12 h-12 rounded-2xl mb-4 flex items-center justify-center font-bold", group.color, group.text)}>{group.id}</div>
                <h4 className="font-headline font-bold text-on-surface text-lg">{group.name}</h4>
                {group.live ? (
                  <p className="text-primary text-xs font-bold mb-6 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    Live Syncing
                  </p>
                ) : (
                  <p className="text-on-surface-variant text-xs mb-6">{group.desc}</p>
                )}
                <div className="flex -space-x-3 mb-4">
                  {[1, 2, 3].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/g${group.id}${i}/50/50`} alt="Avatar" className="w-8 h-8 rounded-full border-2 border-white" referrerPolicy="no-referrer" />
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-surface-container-high flex items-center justify-center text-[10px] font-bold text-on-surface-variant">+12</div>
                </div>
              </div>
            ))}
            <button className="bg-white/50 border-2 border-dashed border-outline-variant/50 p-6 rounded-3xl flex flex-col items-center justify-center text-on-surface-variant hover:border-primary/50 transition-all hover:bg-white">
              <PlusCircle size={32} className="mb-2" />
              <span className="font-headline font-bold text-sm">New Group</span>
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [activePage, setActivePage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage onNewActivity={() => setActivePage('activity')} />;
      case 'activity':
        return <CreateActivityPage onBack={() => setActivePage('dashboard')} />;
      case 'groups':
        return <GroupsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage onNewActivity={() => setActivePage('activity')} />;
    }
  };

  const getPageTitle = () => {
    switch (activePage) {
      case 'dashboard': return 'Editorial Vitality';
      case 'activity': return 'New Activity';
      case 'groups': return 'Activity Details';
      case 'settings': return 'Integration Settings';
      default: return 'Editorial Vitality';
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-body pb-24">
      <Header 
        title={getPageTitle()} 
        showBack={activePage !== 'dashboard'} 
        onBack={() => setActivePage('dashboard')} 
      />
      
      <main className="max-w-7xl mx-auto px-6 pt-8">
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>

      <BottomNav activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
}
