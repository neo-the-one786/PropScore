import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Search, CreditCard, FileText, Star, Users, ArrowRight, User, Mail, Lock, EyeOff, ChevronDown } from 'lucide-react';
import { Logo } from '../components/Logo';
import { Button, Input } from '../components/ui';
import { useApp } from '../context/AppContext';

export const SplashPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAsGuest } = useApp();

  return (
    <div className="min-h-screen bg-navy relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80"
          alt="Modern house"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy" />
      </div>

      {/* Desktop Layout */}
      <div className="relative z-10 hidden md:flex min-h-screen">
        {/* Top nav */}
        <div className="fixed top-0 left-0 right-0 z-20">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
            <Logo variant="light" size="lg" />
            <nav className="flex items-center gap-8">
              {['Home', 'Properties', 'Services', 'Resources'].map(item => (
                <button key={item} className="text-white/80 hover:text-white text-sm font-medium transition-colors cursor-pointer">{item}</button>
              ))}
              <Button variant="outline" size="sm" className="!border-white !text-white hover:!bg-white/10" onClick={() => navigate('/proprietor/properties/new')}>
                List Your Property
              </Button>
            </nav>
          </div>
        </div>

        {/* Hero content */}
        <div className="flex-1 flex items-center">
          <div className="max-w-7xl mx-auto px-8 w-full grid grid-cols-2 gap-12 items-center">
            <div className="animate-slideUp">
              <h1 className="text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                One App.<br />
                All Things<br />
                <span className="text-blue-light">Property.</span>
              </h1>
              <p className="text-lg text-white/70 mt-6 max-w-lg">
                For Tenants, Proprietors & Agents — find, connect, manage payments on one place.
              </p>
              
              <div className="flex items-center gap-4 mt-8">
                {[
                  { icon: Shield, label: 'Verified & Trusted' },
                  { icon: Search, label: 'Smart Search' },
                  { icon: CreditCard, label: 'Easy Payments' },
                  { icon: FileText, label: 'Legal Agreements' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 px-3 py-2 bg-white/10 rounded-lg backdrop-blur-sm">
                    <Icon size={16} className="text-blue-light" />
                    <span className="text-xs text-white/80 font-medium">{label}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8 mt-12">
                {[
                  { value: '10K+', label: 'Properties' },
                  { value: '5K+', label: 'Verified Brokers' },
                  { value: '50K+', label: 'Happy Users' },
                  { value: '99%', label: 'Secure Payments' },
                ].map(({ value, label }) => (
                  <div key={label}>
                    <p className="text-2xl font-bold text-white">{value}</p>
                    <p className="text-xs text-white/50">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Login Card */}
            <div className="animate-slideUp" style={{ animationDelay: '200ms' }}>
              <div className="bg-white rounded-2xl p-6 md:p-10 shadow-2xl w-full max-w-md ml-auto">
                <h2 className="text-2xl font-bold text-text-primary">Welcome Back!</h2>
                <p className="text-sm text-text-secondary mt-1">Log in to continue your journey</p>
                
                <div className="mt-8 space-y-5">
                  <Input
                    type="email"
                    placeholder="Email / Mobile Number"
                    defaultValue="demo@propscore.com"
                    icon={<User size={18} />}
                  />
                  <Input
                    type="password"
                    placeholder="Password"
                    defaultValue="demo123"
                    icon={<Lock size={18} />}
                  />
                  <div className="flex justify-end pt-1">
                    <button className="text-sm text-primary font-semibold cursor-pointer">Forgot Password?</button>
                  </div>
                  <Button fullWidth size="lg" onClick={() => navigate('/demo')} className="mt-2 text-base h-12">
                    Log In <ArrowRight size={18} />
                  </Button>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-xs text-text-muted">or continue with</span>
                    <div className="flex-1 h-px bg-border" />
                  </div>
                  
                  <div className="flex gap-3">
                    {/* Google */}
                    <button onClick={() => navigate('/demo')} className="flex-1 py-2.5 border border-border rounded-xl flex items-center justify-center hover:bg-surface-tertiary transition-colors cursor-pointer">
                      <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                    </button>
                    {/* Apple */}
                    <button onClick={() => navigate('/demo')} className="flex-1 py-2.5 border border-border rounded-xl flex items-center justify-center hover:bg-surface-tertiary transition-colors cursor-pointer">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="black"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09.135.197.283.398.444.603.95 1.203 2.054 2.476 3.407 2.441 1.309-.034 1.815-.826 3.364-.826 1.528 0 1.99.826 3.344.793 1.396-.034 2.378-1.18 3.33-2.396.17-.217.336-.441.493-.67 1.085-1.581 1.534-3.116 1.554-3.196-.034-.014-3.003-1.149-3.023-4.606-.019-2.88 2.355-4.263 2.463-4.32-1.353-1.98-3.411-2.25-4.148-2.316-1.745-.16-3.433 1.054-4.324 1.054-.89 0-2.274-1.048-3.69-1.018l-.008-.008h-.004zm1.534-7.227c-1.229.055-2.847.818-3.695 1.834-.735.882-1.328 2.16-1.171 3.411.004.028.017.054.022.083 1.347.1 2.85-.72 3.655-1.722.784-.962 1.293-2.213 1.127-3.447-.008-.052-.023-.1-.033-.159z"/></svg>
                    </button>
                    {/* Facebook */}
                    <button onClick={() => navigate('/demo')} className="flex-1 py-2.5 border border-border rounded-xl flex items-center justify-center hover:bg-surface-tertiary transition-colors cursor-pointer">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    </button>
                  </div>
                  
                  <p className="text-center text-sm text-text-secondary">
                    Don't have an account? <button onClick={() => navigate('/signup')} className="text-primary font-semibold cursor-pointer">Sign Up</button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="relative z-10 md:hidden min-h-screen flex flex-col justify-between p-6">
        <div className="flex justify-center pt-12">
          <Logo variant="light" size="lg" />
        </div>
        
        <div className="text-center my-auto py-12 animate-slideUp">
          <h1 className="text-3xl font-extrabold text-white leading-tight">
            Your Property Journey<br />
            Starts <span className="text-blue-light">Here.</span>
          </h1>
          <p className="text-sm text-white/70 mt-4 max-w-sm mx-auto">
            Find the right property. Connect with trusted people. Manage payments on one place.
          </p>
        </div>
        
        <div className="space-y-3 pb-8 animate-slideUp" style={{ animationDelay: '200ms' }}>
          <Button fullWidth size="lg" onClick={() => navigate('/demo')}>
            Log In / Sign Up
          </Button>
          <Button
            fullWidth
            size="lg"
            variant="outline"
            className="!border-white/30 !text-white hover:!bg-white/10"
            onClick={() => {
              loginAsGuest();
              navigate('/tenant');
            }}
          >
            Explore as Guest
          </Button>
          
          <div className="flex items-center justify-center gap-2 pt-4">
            <Shield size={14} className="text-success-light" />
            <p className="text-xs text-white/50">Safe. Secure. Trusted by thousands.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── DEMO MODE SELECTOR ───
export const DemoPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useApp();

  const roles = [
    {
      role: 'tenant' as const,
      name: 'Akshat Mishra',
      label: 'Tenant',
      description: 'Explore properties and find your next home.',
      icon: Search,
      color: 'from-primary to-blue',
      initials: 'AM',
    },
    {
      role: 'proprietor' as const,
      name: 'Anushka Sharma',
      label: 'Proprietor',
      description: 'Manage properties, tenants and payments.',
      icon: Users,
      color: 'from-orange to-amber',
      initials: 'AS',
    },
    {
      role: 'agent' as const,
      name: 'Monalisha Das',
      label: 'Agent',
      description: 'Manage listings, tenants and clients.',
      icon: Star,
      color: 'from-purple to-purple-light',
      initials: 'MD',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-navy-light to-primary-dark flex items-center justify-center p-6">
      <div className="w-full max-w-lg animate-slideUp">
        <div className="text-center mb-8">
          <Logo variant="light" size="lg" className="justify-center" />
          <h2 className="text-2xl font-bold text-white mt-6">Choose Demo Experience</h2>
          <p className="text-white/60 text-sm mt-2">Select a role to explore PropScore.com</p>
        </div>
        
        <div className="space-y-4">
          {roles.map(({ role, name, label, description, color, initials }) => (
            <button
              key={role}
              onClick={() => {
                login(role);
                navigate(`/${role}`);
              }}
              className="w-full bg-white rounded-2xl p-5 flex items-center gap-4 hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer text-left group"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                {initials}
              </div>
              <div className="flex-1">
                <p className="font-bold text-text-primary text-lg">{name}</p>
                <p className="text-xs font-semibold text-primary uppercase tracking-wide">{label}</p>
                <p className="text-sm text-text-secondary mt-0.5">{description}</p>
              </div>
              <ArrowRight size={20} className="text-text-muted group-hover:text-primary transition-colors" />
            </button>
          ))}
        </div>
        
        <p className="text-center text-white/40 text-xs mt-8">
          This is a demo environment with simulated data
        </p>
      </div>
    </div>
  );
};

// ─── LOGIN PAGE ───
export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface-secondary flex items-center justify-center p-6">
      <div className="w-full max-w-md animate-slideUp">
        <div className="text-center mb-8">
          <Logo className="justify-center" />
        </div>
        
        <div className="bg-white rounded-2xl p-6 md:p-10 shadow-xl max-w-md w-full">
          <h2 className="text-2xl font-bold text-text-primary">Welcome Back!</h2>
          <p className="text-sm text-text-secondary mt-1">Log in to continue your journey</p>
          
          <div className="mt-8 space-y-5">
            <Input
              type="email"
              placeholder="Email / Mobile Number"
              defaultValue="demo@propscore.com"
              icon={<User size={18} />}
            />
            <Input
              type="password"
              placeholder="Password"
              defaultValue="demo123"
              icon={<Lock size={18} />}
            />
            <div className="flex justify-end pt-1">
              <button className="text-sm text-primary font-semibold cursor-pointer">Forgot Password?</button>
            </div>
            <Button fullWidth size="lg" onClick={() => navigate('/demo')} className="mt-2 text-base h-12">
              Log In <ArrowRight size={18} />
            </Button>
            
            <div className="flex items-center gap-3 py-2">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-text-muted">or continue with</span>
              <div className="flex-1 h-px bg-border" />
            </div>
            
            <div className="flex gap-3">
              {/* Google */}
              <button onClick={() => navigate('/demo')} className="flex-1 py-2.5 border border-border rounded-xl flex items-center justify-center hover:bg-surface-tertiary transition-colors cursor-pointer">
                <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              </button>
              {/* Apple */}
              <button onClick={() => navigate('/demo')} className="flex-1 py-2.5 border border-border rounded-xl flex items-center justify-center hover:bg-surface-tertiary transition-colors cursor-pointer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="black"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09.135.197.283.398.444.603.95 1.203 2.054 2.476 3.407 2.441 1.309-.034 1.815-.826 3.364-.826 1.528 0 1.99.826 3.344.793 1.396-.034 2.378-1.18 3.33-2.396.17-.217.336-.441.493-.67 1.085-1.581 1.534-3.116 1.554-3.196-.034-.014-3.003-1.149-3.023-4.606-.019-2.88 2.355-4.263 2.463-4.32-1.353-1.98-3.411-2.25-4.148-2.316-1.745-.16-3.433 1.054-4.324 1.054-.89 0-2.274-1.048-3.69-1.018l-.008-.008h-.004zm1.534-7.227c-1.229.055-2.847.818-3.695 1.834-.735.882-1.328 2.16-1.171 3.411.004.028.017.054.022.083 1.347.1 2.85-.72 3.655-1.722.784-.962 1.293-2.213 1.127-3.447-.008-.052-.023-.1-.033-.159z"/></svg>
              </button>
              {/* Facebook */}
              <button onClick={() => navigate('/demo')} className="flex-1 py-2.5 border border-border rounded-xl flex items-center justify-center hover:bg-surface-tertiary transition-colors cursor-pointer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </button>
            </div>
            
            <p className="text-center text-sm text-text-secondary">
              Don't have an account? <button onClick={() => navigate('/signup')} className="text-primary font-semibold cursor-pointer">Sign Up</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── SIGNUP PAGE ───
export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [selectedRole, setSelectedRole] = React.useState<'tenant' | 'proprietor' | 'agent' | 'both'>('tenant');

  const handleSignup = () => {
    const role = selectedRole === 'both' ? 'tenant' : selectedRole;
    login(role as any);
    navigate(`/${role}`);
  };

  return (
    <div className="min-h-screen bg-surface-secondary flex items-center justify-center p-6">
      <div className="w-full max-w-md animate-slideUp">
        <div className="text-center mb-6">
          <Logo className="justify-center" />
        </div>
        
        <div className="bg-white rounded-2xl p-6 md:p-10 shadow-xl max-w-md w-full">
          <h2 className="text-2xl font-bold text-text-primary">Create Your Account</h2>
          <p className="text-sm text-text-secondary mt-1">Join PropScore.com and simplify your living experience</p>
          
          <div className="mt-8 space-y-5">
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none text-text-muted">
                <Users size={18} />
              </div>
              <select
                value={selectedRole}
                onChange={e => setSelectedRole(e.target.value as any)}
                className="w-full pl-11 pr-11 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none bg-white"
              >
                <option value="" disabled>Choose your role</option>
                <option value="tenant">Tenant</option>
                <option value="proprietor">Proprietor</option>
                <option value="agent">Agent</option>
                <option value="both">Both Tenant & Proprietor</option>
              </select>
              <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            </div>
            
            <Input
              type="text"
              placeholder="Full Name"
              icon={<User size={18} />}
            />
            <Input
              type="email"
              placeholder="Email / Mobile Number"
              icon={<Mail size={18} />}
            />
            <Input
              type="password"
              placeholder="Password"
              icon={<Lock size={18} />}
            />
            <Input
              type="password"
              placeholder="Confirm Password"
              icon={<Lock size={18} />}
            />
            
            <label className="flex items-start gap-2 text-xs text-text-secondary cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-0.5 accent-primary" />
              I agree to PropScore.com's Terms of Use and Privacy Policy
            </label>
            
            <Button fullWidth size="lg" onClick={handleSignup}>Sign Up</Button>
            
            <p className="text-center text-sm text-text-secondary">
              Already have an account? <button onClick={() => navigate('/login')} className="text-primary font-semibold cursor-pointer">Log In</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
