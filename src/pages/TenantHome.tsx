import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowUpDown, Map, Shield, Brain, CreditCard, FileText, Headphones, Building, RotateCcw, ChevronRight, Home, Sparkles } from 'lucide-react';
import { PropertyCard, FeatureCard, QuickActionCard } from '../components/PropertyCard';
import { properties } from '../data/properties';
import { localities } from '../data/localities';
import { AppLayout } from '../components/Navigation';

export const TenantHomePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  const rasulgarhProps = properties.filter(p => p.locality === 'Rasulgarh').slice(0, 4);
  const featuredProps = properties.filter(p => p.featured).slice(0, 4);
  
  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/tenant/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/tenant/search');
    }
  };

  return (
    <AppLayout>
      <div className="animate-fadeIn">
        {/* Search Bar */}
        <div className="px-5 pt-6 md:px-0">
          <div className="relative" onClick={handleSearch}>
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search by locality, BHK, Price, Property"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              className="w-full pl-11 pr-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
          
          {/* Filter Controls */}
          <div className="flex items-center gap-2 mt-3">
            <button onClick={() => navigate('/tenant/search')} className="flex items-center gap-1.5 px-3 py-2 bg-white border border-border rounded-lg text-xs font-medium text-text-secondary hover:bg-surface-tertiary transition-colors cursor-pointer">
              <SlidersHorizontal size={14} /> Filters
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-white border border-border rounded-lg text-xs font-medium text-text-secondary hover:bg-surface-tertiary transition-colors cursor-pointer">
              <ArrowUpDown size={14} /> Sort by
            </button>
            <button onClick={() => navigate('/tenant/search?view=map')} className="flex items-center gap-1.5 px-3 py-2 bg-white border border-border rounded-lg text-xs font-medium text-text-secondary hover:bg-surface-tertiary transition-colors cursor-pointer">
              <Map size={14} /> Map
            </button>
          </div>
        </div>

        {/* Rasulgarh Properties */}
        <section className="mt-8 px-5 md:px-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-text-primary">20+ flats in Rasulgarh</h2>
            <button onClick={() => navigate('/tenant/search?locality=Rasulgarh')} className="text-sm font-semibold text-primary cursor-pointer">See all</button>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {rasulgarhProps.map(p => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>

        {/* Discover Services */}
        <section className="mt-8 px-5 md:px-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-text-primary">Discover Services</h2>
            <button onClick={() => navigate('/tenant/search')} className="text-sm font-semibold text-primary cursor-pointer">See all</button>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {featuredProps.map(p => (
              <PropertyCard key={p.id} property={p} variant="featured" />
            ))}
          </div>
        </section>

        {/* Trust Section */}
        <section className="mt-8 px-5 md:px-0">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-text-primary">Trusted by millions across India</h2>
          </div>
          <div className="grid grid-cols-3 gap-3 md:grid-cols-7">
            {[
              { icon: <Shield size={20} strokeWidth={2} />, title: 'Verified & Trusted', colorClass: 'bg-purple/5', iconColorClass: 'text-purple' },
              { icon: <Search size={20} strokeWidth={2} />, title: 'AI Trained Match Making', colorClass: 'bg-orange/5', iconColorClass: 'text-orange' },
              { icon: <CreditCard size={20} strokeWidth={2} />, title: 'Easy Payments', colorClass: 'bg-success/5', iconColorClass: 'text-success' },
              { icon: <FileText size={20} strokeWidth={2} />, title: 'Legal Agreements', colorClass: 'bg-primary/5', iconColorClass: 'text-primary' },
              { icon: <Headphones size={20} strokeWidth={2} />, title: '24/7 Support', colorClass: 'bg-info/5', iconColorClass: 'text-info' },
              { icon: <Building size={20} strokeWidth={2} />, title: 'Property Management', colorClass: 'bg-primary/5', iconColorClass: 'text-primary' },
              { icon: <RotateCcw size={20} strokeWidth={2} />, title: '30 Days Money Back Guarantee', colorClass: 'bg-danger/5', iconColorClass: 'text-danger' },
            ].map(f => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mt-8 px-5 md:px-0 pb-6">
          <h2 className="text-xl font-bold text-text-primary mb-4">Quick Actions</h2>
          <div className="flex flex-col">
            <QuickActionCard
              icon={<Home size={20} />}
              title="Know your flat type"
              onClick={() => navigate('/tenant/matches')}
              color="bg-primary/5 text-primary"
            />
            <QuickActionCard
              icon={<Building size={20} />}
              title="List properties"
              onClick={() => navigate('/proprietor/properties/new')}
              color="bg-success/5 text-success"
            />
            <QuickActionCard
              icon={<FileText size={20} />}
              title="Draft agreement"
              onClick={() => navigate('/proprietor/agreements')}
              color="bg-orange/5 text-orange"
            />
          </div>
        </section>

        {/* Nearby Localities */}
        <section className="mt-4 px-4 md:px-6 pb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-text-primary">Properties at Location</h2>
            <button onClick={() => navigate('/tenant/search')} className="text-sm font-semibold text-primary cursor-pointer">See all</button>
          </div>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 md:grid md:grid-cols-4">
            {localities.slice(0, 4).map(loc => (
              <button
                key={loc.id}
                onClick={() => navigate(`/tenant/search?locality=${loc.name}`)}
                className="min-w-[140px] md:min-w-0 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer text-left"
              >
                <div className="h-28 bg-gradient-to-br from-primary/20 to-primary/10 relative">
                  <img src={`https://images.unsplash.com/photo-1542314831-c53cd4b85ca2?w=300&h=200&fit=crop`} alt={loc.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="font-bold text-sm text-white">{loc.name}</p>
                    <p className="text-[10px] text-white/80">{loc.distance} away</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Footer */}
        <section className="px-4 pb-10 text-center">
          <p className="text-sm font-bold text-text-primary mb-4">Find us on:</p>
          <div className="flex justify-center gap-4">
            {/* X Logo */}
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-white cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </div>
            {/* Facebook Logo */}
            <div className="w-10 h-10 bg-[#1877F2] rounded-lg flex items-center justify-center text-white cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </div>
            {/* Instagram Logo */}
            <div className="w-10 h-10 bg-gradient-to-tr from-[#FFDC80] via-[#F56040] to-[#833AB4] rounded-lg flex items-center justify-center text-white cursor-pointer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </div>
            {/* YouTube Logo */}
            <div className="w-10 h-10 bg-[#FF0000] rounded-lg flex items-center justify-center text-white cursor-pointer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </div>
            {/* LinkedIn Logo */}
            <div className="w-10 h-10 bg-[#0A66C2] rounded-lg flex items-center justify-center text-white cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  );
};
