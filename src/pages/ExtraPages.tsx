import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Check, Search, ChevronRight, Heart, Mic, Users, User } from 'lucide-react';
import { properties } from '../data/properties';
import { socialPosts, requirementChips } from '../data/localities';
import { PropertyCard } from '../components/PropertyCard';
import { useApp } from '../context/AppContext';
import { Avatar, Button } from '../components/ui';
import { AppLayout } from '../components/Navigation';

// ─── AI MATCH PAGE ───
export const AIMatchPage: React.FC = () => {
  const [step, setStep] = useState<'form' | 'loading' | 'results'>('form');
  const [formData, setFormData] = useState({
    location: 'Patia',
    budget: '15000',
    bhk: '2',
    moveIn: '2025-06-01',
    furnishing: 'semi-furnished',
  });
  
  const matches = [
    { property: properties[0], score: 94, reasons: ['Within your budget', 'Preferred locality', '2 BHK matches your requirement', 'Available from your preferred date', 'Semi-Furnished'] },
    { property: properties[8], score: 89, reasons: ['Preferred locality', '2 BHK matches', 'Good amenities', 'Slightly above budget'] },
    { property: properties[13], score: 84, reasons: ['Close to preferred area', '2 BHK matches', 'Good connectivity', 'Within budget'] },
  ];

  const handleMatch = () => {
    setStep('loading');
    setTimeout(() => setStep('results'), 2500);
  };

  return (
    <AppLayout>
      <div className="px-5 md:px-0 pt-6 animate-fadeIn max-w-2xl mx-auto pb-10">
        {step === 'form' && (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple rounded-xl flex items-center justify-center">
                <Sparkles size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text-primary">AI Property Match</h1>
                <p className="text-sm text-text-secondary">Let AI find your perfect property</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm space-y-5">
              <div>
                <label className="text-sm font-medium">Preferred Location</label>
                <select value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm">
                  {['Patia', 'Kalinga Nagar', 'Saheed Nagar', 'Nayapalli', 'Jaydev Vihar', 'Rasulgarh'].map(loc => (
                    <option key={loc}>{loc}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Budget (₹/month)</label>
                <input type="number" value={formData.budget} onChange={e => setFormData({ ...formData, budget: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium">BHK</label>
                <div className="flex gap-2 mt-1">
                  {['1', '2', '3', '4'].map(bhk => (
                    <button
                      key={bhk}
                      onClick={() => setFormData({ ...formData, bhk })}
                      className={`px-4 py-2 rounded-lg text-sm font-medium cursor-pointer ${
                        formData.bhk === bhk ? 'bg-primary text-white' : 'bg-surface-tertiary text-text-secondary'
                      }`}
                    >
                      {bhk} BHK
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Move-in Date</label>
                <input type="date" value={formData.moveIn} onChange={e => setFormData({ ...formData, moveIn: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium">Furnishing</label>
                <div className="flex gap-2 mt-1 flex-wrap">
                  {['furnished', 'semi-furnished', 'unfurnished'].map(f => (
                    <button
                      key={f}
                      onClick={() => setFormData({ ...formData, furnishing: f })}
                      className={`px-3 py-2 rounded-lg text-sm font-medium capitalize cursor-pointer ${
                        formData.furnishing === f ? 'bg-primary text-white' : 'bg-surface-tertiary text-text-secondary'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <Button fullWidth size="lg" onClick={handleMatch}>
                <Sparkles size={18} /> Find My Match
              </Button>
            </div>
          </>
        )}

        {step === 'loading' && (
          <div className="flex flex-col items-center justify-center py-20 animate-fadeIn">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-purple rounded-full flex items-center justify-center mb-6 animate-pulse-soft">
              <Sparkles size={36} className="text-white" />
            </div>
            <h2 className="text-xl font-bold text-text-primary">Finding Your Match...</h2>
            <p className="text-sm text-text-secondary mt-2">Analyzing 500+ properties</p>
            <div className="w-48 h-1.5 bg-border rounded-full mt-6 overflow-hidden">
              <div className="h-full bg-primary rounded-full animate-[pulse-soft_1s_ease-in-out_infinite]" style={{ width: '70%' }} />
            </div>
          </div>
        )}

        {step === 'results' && (
          <>
            <h1 className="text-xl font-bold text-text-primary mb-5">AI Match Results</h1>
            <div className="space-y-5">
              {matches.map(({ property, score, reasons }, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-sm animate-slideUp" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold text-white text-xl ${
                        score >= 90 ? 'bg-success' : score >= 85 ? 'bg-primary' : 'bg-blue'
                      }`}>
                        {score}%
                      </div>
                      <div>
                        <p className="font-bold text-text-primary">{score >= 90 ? 'Excellent' : score >= 85 ? 'Great' : 'Good'} Match</p>
                        <p className="text-xs text-text-secondary">{property.title} · {property.locality}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    {reasons.map((reason, j) => (
                      <p key={j} className="flex items-center gap-2 text-sm text-text-secondary py-0.5">
                        <Check size={14} className="text-success flex-shrink-0" /> {reason}
                      </p>
                    ))}
                  </div>
                  
                  <PropertyCard property={property} variant="search" />
                </div>
              ))}
            </div>
            
            <Button fullWidth variant="outline" className="mt-4" onClick={() => setStep('form')}>
              Refine Preferences
            </Button>
          </>
        )}
      </div>
    </AppLayout>
  );
};

// ─── SOCIAL / FLATMATE ───
export const SocialPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'Friends' | 'Flatmate' | 'Proprietor'>('Friends');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-surface-secondary flex flex-col">
      {/* Header */}
      <header className="bg-white px-4 py-3 flex items-center gap-3 sticky top-0 z-30">
        <button onClick={() => navigate(-1)} className="p-2 border border-border/50 rounded-2xl cursor-pointer hover:bg-surface-tertiary">
          <ChevronRight size={20} className="text-text-primary rotate-180" />
        </button>
        <div className="flex-1 flex justify-center">
          <button className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary/5 cursor-pointer">
            <Avatar initials="AM" role="tenant" size="xs" />
            <span className="text-sm font-bold text-primary">Akshat-Tenant</span>
            <ChevronRight size={16} className="text-primary rotate-90" />
          </button>
        </div>
        <div className="w-10"></div> {/* Spacer for center alignment */}
      </header>

      <div className="flex-1 px-4 md:px-6 pt-4 animate-fadeIn pb-8 bg-white">
        {/* Search */}
        <div className="relative mb-6">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-12 py-3.5 bg-white border border-border/50 rounded-2xl text-sm font-semibold text-text-primary shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] focus:outline-none"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-surface-secondary rounded-full cursor-pointer">
            <Mic size={16} className="text-text-primary" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex justify-between border-b border-border mb-6">
          {(['Friends', 'Flatmate', 'Proprietor'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 flex items-center justify-center gap-2 pb-4 text-sm font-bold transition-colors cursor-pointer relative ${
                activeTab === tab ? 'text-primary' : 'text-text-primary'
              }`}
            >
              {tab === 'Friends' && <Users size={18} className={activeTab === tab ? 'text-primary' : 'text-primary'} />}
              {tab === 'Flatmate' && <User size={18} className={activeTab === tab ? 'text-orange' : 'text-orange'} />}
              {tab === 'Proprietor' && <User size={18} className={activeTab === tab ? 'text-success' : 'text-success'} />}
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* Requirement chips */}
        <div className="flex gap-3 overflow-x-auto hide-scrollbar mb-6 pb-2">
          {requirementChips.slice(0, 4).map((chip, i) => {
            const parts = chip.split(' in ');
            const top = parts[0];
            const bottom = parts[1] ? `Near ${parts[1]}` : (i === 1 ? 'In 7000' : 'Required');
            return (
              <button key={chip} className="flex gap-2 p-3 min-w-[120px] bg-primary/5 rounded-2xl cursor-pointer shadow-sm border border-primary/10">
                <div className="pt-0.5"><User size={18} className="text-primary" /></div>
                <div className="text-left">
                  <p className="text-xs font-bold text-text-primary">{top}</p>
                  <p className="text-[10px] font-bold text-text-primary mt-0.5">{bottom}</p>
                </div>
              </button>
            );
          })}
          <button className="flex items-center justify-center p-3 min-w-[60px] bg-primary/5 rounded-2xl cursor-pointer shadow-sm border border-primary/10">
            <span className="text-xs font-bold text-text-primary">+2</span>
          </button>
        </div>

        {/* People */}
        <div className="bg-white rounded-3xl p-5 shadow-[0_2px_15px_-3px_rgba(6,81,237,0.08)] border border-border/50">
          <div className="space-y-0">
            {socialPosts.map((post, i) => {
              const borderColors = ['border-primary', 'border-blue', 'border-orange', 'border-success'];
              const bgColors = ['bg-primary/5', 'bg-blue/5', 'bg-orange/5', 'bg-success/5'];
              return (
                <button
                  key={post.id}
                  onClick={() => navigate(`/user/${post.userId}`)}
                  className={`w-full flex items-center gap-4 py-4 cursor-pointer text-left ${i !== socialPosts.length - 1 ? 'border-b border-border/50' : ''}`}
                >
                  <div className={`w-14 h-14 rounded-full border-2 ${borderColors[i % 4]} ${bgColors[i % 4]} flex items-center justify-center text-xl font-bold ${borderColors[i % 4].replace('border-', 'text-')}`}>
                    <User size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="text-lg font-bold text-text-primary">{post.userName}</p>
                      <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                        <Check size={10} className="text-white" strokeWidth={3} />
                      </div>
                    </div>
                    <p className="text-sm font-medium text-text-secondary mt-0.5 flex items-center gap-1.5">
                      {post.description} <span className="text-text-muted text-[10px]">●</span> {post.locality}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── FAVOURITES ───
export const FavouritesPage: React.FC = () => {
  const { favourites } = useApp();
  const favProps = properties.filter(p => favourites.includes(p.id));

  return (
    <AppLayout>
      <div className="px-5 md:px-0 pt-6 animate-fadeIn pb-10">
        <h1 className="text-xl font-bold text-text-primary mb-4">My Favourites</h1>
        
        {favProps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {favProps.map(p => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 bg-surface-tertiary rounded-full flex items-center justify-center mb-4">
              <Heart size={28} className="text-text-muted" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary">No favourites yet</h3>
            <p className="text-sm text-text-secondary mt-1">Start exploring and save properties you like</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
};
