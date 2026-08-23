import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, MessageCircle, User, Send, ChevronDown, Bell, Menu, Heart, Settings, LogOut, PlusSquare, MoreVertical } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Logo } from './Logo';
import { Badge, BottomSheet, Avatar } from './ui';
import type { UserRole } from '../data/users';
import { notifications as notifData } from '../data/localities';

// ─── MOBILE BOTTOM NAVIGATION ───
interface BottomNavProps {
  role: UserRole;
}

export const BottomNavigation: React.FC<BottomNavProps> = ({ role }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const tenantTabs = [
    { icon: Home, label: 'Home', path: '/tenant', color: 'text-blue' },
    { icon: MessageCircle, label: 'Messages', path: '/tenant/messages', color: 'text-blue' },
    { icon: User, label: 'Profile', path: '/tenant/profile', color: 'text-blue' },
  ];

  const proprietorTabs = [
    { icon: Home, label: 'Home', path: '/proprietor', color: 'text-orange' },
    { icon: PlusSquare, label: 'Post Property', path: '/proprietor/properties/new', color: 'text-orange' },
    { icon: User, label: 'Profile', path: '/proprietor/profile', color: 'text-orange' },
  ];

  const agentTabs = [
    { icon: Home, label: 'Home', path: '/agent', color: 'text-primary' },
    { icon: MessageCircle, label: 'Messages', path: '/tenant/messages', color: 'text-primary' },
    { icon: User, label: 'Profile', path: '/agent/profile', color: 'text-primary' },
  ];

  const tabs = role === 'proprietor' ? proprietorTabs : role === 'agent' ? agentTabs : tenantTabs;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border/50 z-40 md:hidden safe-area-bottom pb-2 shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-around pt-3 px-2 max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path || 
            (tab.path !== '/tenant' && tab.path !== '/proprietor' && tab.path !== '/agent' && location.pathname.startsWith(tab.path));
          const Icon = tab.icon;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center gap-1 transition-colors cursor-pointer w-20 ${
                isActive ? tab.color : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} className={isActive && tab.label === 'Home' ? `fill-current` : ''} />
              {true && (
                <span className="text-[10px] font-bold whitespace-nowrap">{tab.label}</span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

// ─── MOBILE TOP BAR ───
export const MobileTopBar: React.FC = () => {
  const { user, currentRole, switchRole, showToast } = useApp();
  const navigate = useNavigate();
  const [showRoleSelector, setShowRoleSelector] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  
  const roleLabels: Record<UserRole, string> = {
    tenant: 'Tenant',
    proprietor: 'Proprietor',
    agent: 'Agent',
  };

  const roleBadgeVariant: Record<UserRole, 'tenant' | 'proprietor' | 'agent'> = {
    tenant: 'tenant',
    proprietor: 'proprietor',
    agent: 'agent',
  };

  const handleRoleSwitch = (role: UserRole) => {
    switchRole(role);
    setShowRoleSelector(false);
    showToast(`Switched to ${roleLabels[role]} mode`, 'info');
    if (role === 'tenant') navigate('/tenant');
    else if (role === 'proprietor') navigate('/proprietor');
    else navigate('/agent');
  };

  const displayName = user?.name?.split(' ')[0] || 'User';

  return (
    <>
      <header className="sticky top-0 z-30 bg-white border-b border-border/50 md:hidden shadow-sm">
        <div className="flex items-center justify-between px-5 py-4">
          <button onClick={() => setShowMenu(true)} className="p-1 cursor-pointer">
            <Menu size={22} className="text-text-primary" />
          </button>
          
          <button 
            onClick={() => setShowRoleSelector(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-50/50 hover:bg-primary-50 transition-colors cursor-pointer"
          >
            <User size={16} className={currentRole === 'proprietor' || currentRole === 'agent' ? 'text-orange' : 'text-primary'} />
            <span className="text-sm font-semibold text-primary">
              {displayName}-{roleLabels[currentRole]}
            </span>
            <ChevronDown size={14} className="text-text-muted" />
          </button>
          
          <div className="flex items-center gap-1">
            <button onClick={() => setShowNotifications(true)} className="p-1.5 relative cursor-pointer hover:bg-surface-tertiary rounded-full">
              <Bell size={24} className="text-text-primary" />
              <span className="absolute top-1 right-1.5 w-3.5 h-3.5 bg-danger text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white">3</span>
            </button>
            <button className="p-1.5 cursor-pointer hover:bg-surface-tertiary rounded-full">
              <MoreVertical size={24} className="text-text-primary" />
            </button>
          </div>
        </div>
      </header>

      {/* Role Selector Sheet */}
      <BottomSheet isOpen={showRoleSelector} onClose={() => setShowRoleSelector(false)} title="Switch Role">
        <div className="space-y-2">
          {(['tenant', 'proprietor', 'agent'] as UserRole[]).map(role => (
            <button
              key={role}
              onClick={() => handleRoleSwitch(role)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl transition-colors cursor-pointer ${
                currentRole === role ? 'bg-primary-50 border-2 border-primary' : 'bg-surface-secondary hover:bg-surface-tertiary border-2 border-transparent'
              }`}
            >
              <Avatar initials={role === 'tenant' ? 'AM' : role === 'proprietor' ? 'AS' : 'MD'} role={role} size="sm" />
              <div className="flex-1 text-left">
                <p className="font-semibold text-text-primary">
                  {role === 'tenant' ? 'Akshat Mishra' : role === 'proprietor' ? 'Anushka Sharma' : 'Monalisha Das'}
                </p>
                <Badge variant={roleBadgeVariant[role]}>{roleLabels[role]}</Badge>
              </div>
              {currentRole === role && (
                <span className="text-primary font-bold">✓</span>
              )}
            </button>
          ))}
        </div>
      </BottomSheet>

      {/* Notifications Sheet */}
      <BottomSheet isOpen={showNotifications} onClose={() => setShowNotifications(false)} title="Notifications">
        <div className="space-y-3">
          {notifData.map(n => (
            <div key={n.id} className={`flex gap-3 p-3 rounded-xl ${n.read ? '' : 'bg-primary-50'}`}>
              <span className="text-2xl">{n.icon}</span>
              <div className="flex-1">
                <p className="font-semibold text-sm text-text-primary">{n.title}</p>
                <p className="text-xs text-text-secondary mt-0.5">{n.message}</p>
                <p className="text-xs text-text-muted mt-1">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      </BottomSheet>

      {/* Side Menu */}
      {showMenu && (
        <div className="fixed inset-0 z-50" onClick={() => setShowMenu(false)}>
          <div className="absolute inset-0 bg-black/50 animate-fadeIn" />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-2xl animate-slideInRight" onClick={e => e.stopPropagation()}>
            <div className="p-8 bg-gradient-to-br from-primary to-primary-dark text-white">
              <Avatar initials={user?.name?.[0] || 'U'} size="lg" />
              <p className="font-bold text-lg mt-3">{user?.name}</p>
              <Badge variant={roleBadgeVariant[currentRole]} className="mt-1">{roleLabels[currentRole]}</Badge>
            </div>
            <div className="p-4 space-y-1">
              {[
                { icon: Home, label: 'Home', action: () => navigate(`/${currentRole}`) },
                { icon: User, label: 'My Profile', action: () => navigate(`/${currentRole}/profile`) },
                { icon: Heart, label: 'Favourites', action: () => navigate('/tenant/favourites') },
                { icon: Search, label: 'AI Match', action: () => navigate('/tenant/matches') },
                { icon: MessageCircle, label: 'Messages', action: () => navigate('/tenant/messages') },
                { icon: Settings, label: 'Settings', action: () => showToast('Settings coming soon', 'info') },
                { icon: LogOut, label: 'Logout', action: () => { navigate('/'); } },
              ].map(item => (
                <button
                  key={item.label}
                  onClick={() => { item.action(); setShowMenu(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-surface-tertiary transition-colors text-left cursor-pointer"
                >
                  <item.icon size={20} className="text-text-muted" />
                  <span className="font-medium text-text-primary">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// ─── DESKTOP TOP BAR ───
export const DesktopTopBar: React.FC = () => {
  const { user, currentRole, switchRole, showToast } = useApp();
  const navigate = useNavigate();
  const [showRoleSelector, setShowRoleSelector] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const roleLabels: Record<UserRole, string> = {
    tenant: 'Tenant',
    proprietor: 'Proprietor',
    agent: 'Agent',
  };

  const handleRoleSwitch = (role: UserRole) => {
    switchRole(role);
    setShowRoleSelector(false);
    showToast(`Switched to ${roleLabels[role]} mode`, 'info');
    if (role === 'tenant') navigate('/tenant');
    else if (role === 'proprietor') navigate('/proprietor');
    else navigate('/agent');
  };

  return (
    <header className="hidden md:block sticky top-0 z-30 bg-white border-b border-border/50 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-8">
          <button onClick={() => navigate(`/${currentRole}`)} className="cursor-pointer">
            <Logo size="md" />
          </button>
          <nav className="flex items-center gap-6">
            {['Home', 'Properties', 'Services', 'Resources'].map(item => (
              <button
                key={item}
                onClick={() => {
                  if (item === 'Home') navigate(`/${currentRole}`);
                  else if (item === 'Properties') navigate('/tenant/search');
                  else showToast(`${item} coming soon`, 'info');
                }}
                className="text-sm font-medium text-text-secondary hover:text-primary transition-colors cursor-pointer"
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/proprietor/properties/new')}
            className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors cursor-pointer"
          >
            List Your Property
          </button>
          
          <button onClick={() => navigate('/tenant/messages')} className="p-2 hover:bg-surface-tertiary rounded-xl transition-colors relative cursor-pointer">
            <MessageCircle size={20} className="text-text-secondary" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
          </button>
          
          <button onClick={() => setShowNotifications(true)} className="p-2 hover:bg-surface-tertiary rounded-xl transition-colors relative cursor-pointer">
            <Bell size={20} className="text-text-secondary" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-danger text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
          </button>
          
          <div className="relative">
            <button
              onClick={() => setShowRoleSelector(!showRoleSelector)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border hover:bg-surface-tertiary transition-colors cursor-pointer"
            >
              <Avatar initials={user?.name?.[0] || 'U'} size="xs" role={currentRole} />
              <span className="text-sm font-semibold">{user?.name?.split(' ')[0]}</span>
              <ChevronDown size={14} />
            </button>
            
            {showRoleSelector && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-border animate-slideDown">
                {(['tenant', 'proprietor', 'agent'] as UserRole[]).map(role => (
                  <button
                    key={role}
                    onClick={() => handleRoleSwitch(role)}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-surface-tertiary transition-colors first:rounded-t-xl last:rounded-b-xl cursor-pointer ${
                      currentRole === role ? 'bg-primary-50' : ''
                    }`}
                  >
                    <Avatar initials={role === 'tenant' ? 'AM' : role === 'proprietor' ? 'AS' : 'MD'} role={role} size="xs" />
                    <div className="text-left flex-1">
                      <p className="text-sm font-semibold">{role === 'tenant' ? 'Akshat Mishra' : role === 'proprietor' ? 'Anushka Sharma' : 'Monalisha Das'}</p>
                      <p className="text-xs text-text-muted capitalize">{role}</p>
                    </div>
                    {currentRole === role && <span className="text-primary">✓</span>}
                  </button>
                ))}
                <div className="border-t border-border">
                  <button
                    onClick={() => { setShowRoleSelector(false); navigate(`/${currentRole}/profile`); }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-surface-tertiary transition-colors text-left cursor-pointer"
                  >
                    <User size={16} className="text-text-secondary" />
                    <span className="text-sm font-semibold">My Profile</span>
                  </button>
                  <button
                    onClick={() => { setShowRoleSelector(false); navigate('/'); }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-surface-tertiary transition-colors text-left text-danger cursor-pointer rounded-b-xl"
                  >
                    <LogOut size={16} />
                    <span className="text-sm font-semibold">Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Notifications */}
      <BottomSheet isOpen={showNotifications} onClose={() => setShowNotifications(false)} title="Notifications">
        <div className="space-y-3">
          {notifData.map(n => (
            <div key={n.id} className={`flex gap-3 p-3 rounded-xl ${n.read ? '' : 'bg-primary-50'}`}>
              <span className="text-2xl">{n.icon}</span>
              <div className="flex-1">
                <p className="font-semibold text-sm">{n.title}</p>
                <p className="text-xs text-text-secondary mt-0.5">{n.message}</p>
                <p className="text-xs text-text-muted mt-1">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      </BottomSheet>
    </header>
  );
};

// ─── LAYOUT WRAPPER ───
export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentRole } = useApp();
  return (
    <div className="min-h-screen bg-surface-secondary">
      <MobileTopBar />
      <DesktopTopBar />
      <main className="md:max-w-7xl md:mx-auto md:px-8 pb-24 md:pb-12 pt-4">
        {children}
      </main>
      <BottomNavigation role={currentRole} />
    </div>
  );
};
