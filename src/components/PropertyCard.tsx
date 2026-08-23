import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MapPin, Bed, Bath, Maximize, Shield } from 'lucide-react';
import { type Property } from '../data/properties';
import { useApp } from '../context/AppContext';
import { Badge } from './ui';

interface PropertyCardProps {
  property: Property;
  variant?: 'standard' | 'featured' | 'compact' | 'search' | 'dashboard';
  className?: string;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, variant = 'standard', className = '' }) => {
  const navigate = useNavigate();
  const { toggleFavourite, isFavourite, showToast, isGuest } = useApp();
  const fav = isFavourite(property.id);

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isGuest) {
      showToast('Please login to save favourites', 'warning');
      return;
    }
    toggleFavourite(property.id);
    showToast(fav ? 'Removed from favourites' : 'Property added to favourites');
  };

  const handleClick = () => navigate(`/property/${property.id}`);

  const formatRent = (rent: number) => `₹${rent.toLocaleString('en-IN')}`;

  if (variant === 'compact') {
    return (
      <div onClick={handleClick} className={`bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer w-40 flex-shrink-0 ${className}`}>
        <div className="relative h-24">
          <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" loading="lazy" />
          <button onClick={handleFav} className="absolute top-1.5 right-1.5 p-1 bg-white/80 rounded-full cursor-pointer">
            <Heart size={14} fill={fav ? '#dc2626' : 'none'} className={fav ? 'text-danger' : 'text-text-muted'} />
          </button>
        </div>
        <div className="p-2.5">
          <p className="text-xs font-semibold text-text-primary truncate">{property.title}</p>
          <p className="text-[10px] text-text-secondary truncate">{property.locality}, {property.city}</p>
          <p className="text-xs font-bold text-primary mt-1">{formatRent(property.rent)}<span className="text-text-muted font-normal">/month</span></p>
          {property.occupancy !== 'available' && (
            <Badge variant={property.occupancy === 'occupied' ? 'success' : 'warning'} size="sm" className="mt-1">
              {property.occupancy === 'occupied' ? 'Occupied' : 'Vacant'}
            </Badge>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'dashboard') {
    return (
      <div onClick={handleClick} className={`bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer ${className}`}>
        <div className="relative h-36">
          <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" loading="lazy" />
          {property.verified && (
            <div className="absolute top-2 left-2">
              <Badge variant="success" size="sm"><Shield size={10} className="mr-0.5" /> Verified</Badge>
            </div>
          )}
        </div>
        <div className="p-4">
          <p className="font-semibold text-text-primary text-sm">{property.title}</p>
          <p className="text-xs text-text-secondary mt-1">{property.locality}, {property.city}</p>
          <div className="flex items-center justify-between mt-3 text-[11px] text-text-muted">
            <span className="flex items-center gap-1.5"><Bed size={14} className="text-primary/70" />{property.beds} Bed</span>
            <span className="flex items-center gap-1.5"><Bath size={14} className="text-primary/70" />{property.baths} Bath</span>
            <span className="flex items-center gap-1.5"><Maximize size={14} className="text-primary/70" />{property.area} Sqft</span>
          </div>
        </div>
      </div>
    );
  }

  // Standard / Featured / Search
  return (
    <div onClick={handleClick} className={`bg-white rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-all cursor-pointer ${variant === 'featured' ? 'border border-primary/20' : 'border border-border/50'} ${className}`}>
      <div className="relative h-40 md:h-48 p-2 pb-0">
        <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover rounded-xl" loading="lazy" />
        
        <button onClick={handleFav} className="absolute top-4 right-4 p-1.5 bg-transparent rounded-full cursor-pointer">
          <Heart size={20} fill={fav ? '#dc2626' : 'none'} className={fav ? 'text-danger' : 'text-white'} strokeWidth={fav ? 0 : 2} />
        </button>
        
        {property.featured && (
          <div className="absolute bottom-3 left-4">
            <Badge variant="primary" size="sm" className="bg-white/90 text-primary uppercase text-[10px] tracking-wider font-bold shadow-sm">Featured</Badge>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-base text-text-primary truncate">{property.title}</h3>
        <p className="text-sm text-text-secondary mt-1 truncate">
          {property.locality}, {property.city}
        </p>
        
        <p className="text-lg font-bold text-primary mt-3">
          {formatRent(property.rent)}<span className="text-xs text-text-muted font-normal ml-1">/month</span>
        </p>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50 text-[11px] font-medium text-text-secondary">
          <span className="flex items-center gap-1.5"><Bed size={14} className="text-text-muted" strokeWidth={2} />{property.beds} Bed</span>
          <span className="flex items-center gap-1.5"><Bath size={14} className="text-text-muted" strokeWidth={2} />{property.baths} Bath</span>
          <span className="flex items-center gap-1.5"><Maximize size={14} className="text-text-muted" strokeWidth={2} />{property.area} Sqft</span>
        </div>
      </div>
    </div>
  );
};

// ─── TRUST SCORE ───
interface TrustScoreProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const TrustScore: React.FC<TrustScoreProps> = ({ score, size = 'md', showLabel = true }) => {
  const sizes = { sm: 'w-12 h-12', md: 'w-16 h-16', lg: 'w-24 h-24' };
  const textSizes = { sm: 'text-sm', md: 'text-lg', lg: 'text-3xl' };
  const strokeWidth = size === 'lg' ? 4 : 3;
  const radius = size === 'lg' ? 42 : 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  
  const getColor = (s: number) => {
    if (s >= 80) return '#16a34a';
    if (s >= 60) return '#f59e0b';
    return '#dc2626';
  };

  const getLabel = (s: number) => {
    if (s >= 80) return 'Excellent';
    if (s >= 60) return 'Good';
    return 'Fair';
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`${sizes[size]} relative`}>
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="#e2e8f0" strokeWidth={strokeWidth} />
          <circle
            cx="50" cy="50" r={radius} fill="none"
            stroke={getColor(score)} strokeWidth={strokeWidth}
            strokeDasharray={circumference} strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <span className={`absolute inset-0 flex items-center justify-center ${textSizes[size]} font-bold text-text-primary`}>
          {score}
        </span>
      </div>
      {showLabel && (
        <>
          <p className="text-xs font-medium text-text-muted">Trust Score</p>
          <p className="text-xs font-semibold" style={{ color: getColor(score) }}>{getLabel(score)}</p>
        </>
      )}
    </div>
  );
};

// ─── METRIC CARD ───
interface MetricCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  subLabel?: string;
  color?: string;
  onClick?: () => void;
}

export const MetricCard: React.FC<MetricCardProps> = ({ icon, value, label, subLabel, color = 'text-primary', onClick }) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center gap-1.5 p-4 rounded-xl border border-border hover:bg-surface-tertiary transition-colors cursor-pointer flex-1 min-w-0"
  >
    <span className={color}>{icon}</span>
    <span className="text-xl font-bold text-text-primary mt-1">{value}</span>
    <span className="text-xs text-text-muted">{label}</span>
    {subLabel && <span className="text-[11px] text-text-secondary">{subLabel}</span>}
  </button>
);

// ─── FEATURE CARD ───
export const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description?: string; colorClass?: string; iconColorClass?: string; className?: string }> = ({ icon, title, description, colorClass = 'bg-primary-50', iconColorClass = 'text-primary', className = '' }) => (
  <div className={`${colorClass} rounded-2xl p-5 flex flex-col items-center text-center gap-2 ${className}`}>
    <div className={`w-12 h-12 rounded-full bg-white flex items-center justify-center ${iconColorClass} shadow-sm`}>
      {icon}
    </div>
    <p className="text-sm font-bold text-text-primary leading-tight mt-2">{title}</p>
    {description && <p className="text-xs text-text-secondary leading-snug mt-1">{description}</p>}
  </div>
);

// ─── QUICK ACTION CARD ───
export const QuickActionCard: React.FC<{ icon: React.ReactNode; title: string; onClick: () => void; color?: string }> = ({
  icon, title, onClick, color = 'bg-primary-50 text-primary',
}) => (
  <button
    onClick={onClick}
    className={`flex items-center justify-between w-full rounded-2xl p-5 transition-all cursor-pointer mb-4 ${color}`}
  >
    <div className="flex items-center gap-5">
      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm opacity-90">
        {icon}
      </div>
      <p className="text-base font-bold opacity-90">{title}</p>
    </div>
    <div className="opacity-70">
      {/* chevron is in the icon from caller */}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
    </div>
  </button>
);
