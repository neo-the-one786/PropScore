import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowUpDown, Map, X, MapPin } from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { properties } from '../data/properties';
import { localities } from '../data/localities';
import { AppLayout } from '../components/Navigation';
import { Button, BottomSheet } from '../components/ui';

export const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialLocality = searchParams.get('locality') || '';
  const viewMode = searchParams.get('view') || 'list';
  
  const [query, setQuery] = useState(initialQuery || initialLocality);
  const [showFilters, setShowFilters] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [showMap, setShowMap] = useState(viewMode === 'map');
  
  // Filter state
  const [selectedBHK, setSelectedBHK] = useState<number | null>(null);
  const [minRent, setMinRent] = useState('');
  const [maxRent, setMaxRent] = useState('');
  const [propertyType, setPropertyType] = useState<string>('');
  const [furnishing, setFurnishing] = useState<string>('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  
  const filteredProperties = useMemo(() => {
    let result = [...properties];
    
    // Search query
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.locality.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        `${p.bhk} bhk`.includes(q) ||
        `${p.bhk}bhk`.includes(q)
      );
    }
    
    // Filters
    if (selectedBHK) result = result.filter(p => p.bhk === selectedBHK);
    if (minRent) result = result.filter(p => p.rent >= parseInt(minRent));
    if (maxRent) result = result.filter(p => p.rent <= parseInt(maxRent));
    if (propertyType) result = result.filter(p => p.type === propertyType);
    if (furnishing) result = result.filter(p => p.furnishing === furnishing);
    if (verifiedOnly) result = result.filter(p => p.verified);
    
    // Sort
    if (sortBy === 'price-low') result.sort((a, b) => a.rent - b.rent);
    else if (sortBy === 'price-high') result.sort((a, b) => b.rent - a.rent);
    else if (sortBy === 'newest') result.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
    
    return result;
  }, [query, selectedBHK, minRent, maxRent, propertyType, furnishing, verifiedOnly, sortBy]);

  // Group by locality
  const groupedByLocality = useMemo(() => {
    const groups: Record<string, typeof properties> = {};
    filteredProperties.forEach(p => {
      if (!groups[p.locality]) groups[p.locality] = [];
      groups[p.locality].push(p);
    });
    return groups;
  }, [filteredProperties]);

  const clearFilters = () => {
    setSelectedBHK(null);
    setMinRent('');
    setMaxRent('');
    setPropertyType('');
    setFurnishing('');
    setVerifiedOnly(false);
  };

  return (
    <AppLayout>
      <div className="animate-fadeIn">
        {/* Search Header */}
        <div className="px-4 pt-4 md:px-6 md:pt-6 sticky top-[57px] md:top-[65px] z-20 bg-surface-secondary pb-3">
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search by locality, BHK, Price..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 cursor-pointer">
                <X size={16} className="text-text-muted" />
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-2 mt-3">
            <button onClick={() => setShowFilters(true)} className="flex items-center gap-1.5 px-3 py-2 bg-white border border-border rounded-lg text-xs font-medium text-text-secondary hover:bg-surface-tertiary transition-colors cursor-pointer">
              <SlidersHorizontal size={14} /> Filters
              {(selectedBHK || minRent || maxRent || propertyType || furnishing || verifiedOnly) && (
                <span className="w-2 h-2 bg-primary rounded-full" />
              )}
            </button>
            <button onClick={() => setShowSort(true)} className="flex items-center gap-1.5 px-3 py-2 bg-white border border-border rounded-lg text-xs font-medium text-text-secondary hover:bg-surface-tertiary transition-colors cursor-pointer">
              <ArrowUpDown size={14} /> Sort by
            </button>
            <button onClick={() => setShowMap(!showMap)} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${showMap ? 'bg-primary text-white' : 'bg-white border border-border text-text-secondary hover:bg-surface-tertiary'}`}>
              <Map size={14} /> Map
            </button>
          </div>
        </div>

        {/* Map View */}
        {showMap && (
          <div className="mx-4 md:mx-6 mt-4 bg-white rounded-2xl overflow-hidden shadow-sm" style={{ height: '300px' }}>
            <div className="relative w-full h-full bg-gradient-to-br from-green-50 via-blue-50 to-green-50">
              {/* Simulated map */}
              <div className="absolute inset-0 opacity-20">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94a3b8" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
              
              {/* Location markers */}
              {localities.slice(0, 6).map((loc, i) => {
                const positions = [
                  { top: '25%', left: '30%' }, { top: '40%', left: '55%' },
                  { top: '60%', left: '35%' }, { top: '35%', left: '70%' },
                  { top: '55%', left: '60%' }, { top: '70%', left: '45%' },
                ];
                const pos = positions[i];
                return (
                  <button
                    key={loc.id}
                    onClick={() => setQuery(loc.name)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                    style={pos}
                  >
                    <div className="bg-primary text-white px-2 py-1 rounded-lg text-xs font-semibold shadow-lg group-hover:scale-110 transition-transform whitespace-nowrap">
                      {loc.name}
                    </div>
                    <div className="w-3 h-3 bg-primary rounded-full mx-auto -mt-0.5 border-2 border-white shadow" />
                  </button>
                );
              })}
              
              {/* Current location */}
              <div className="absolute top-[48%] left-[48%] transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-4 h-4 bg-blue rounded-full border-3 border-white shadow-lg animate-pulse" />
                <div className="w-8 h-8 bg-blue/20 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping" />
              </div>
            </div>
          </div>
        )}

        {/* Locality Cards */}
        {!query && (
          <section className="mt-4 px-4 md:px-6">
            <h3 className="text-base font-bold text-text-primary mb-3">Properties at Location</h3>
            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 md:grid md:grid-cols-4">
              {localities.slice(0, 4).map(loc => (
                <button
                  key={loc.id}
                  onClick={() => setQuery(loc.name)}
                  className="min-w-[140px] md:min-w-0 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer text-left"
                >
                  <div className="h-16 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <div className="p-2.5">
                    <p className="font-semibold text-sm text-text-primary">{loc.name}</p>
                    <p className="text-xs text-text-muted">{loc.distance} away</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Results */}
        <section className="mt-4 px-4 md:px-6 pb-6">
          {query ? (
            <>
              <p className="text-sm text-text-secondary mb-4">
                {filteredProperties.length} properties found{query ? ` for "${query}"` : ''}
              </p>
              
              {Object.entries(groupedByLocality).length > 0 ? (
                Object.entries(groupedByLocality).map(([locality, props]) => (
                  <div key={locality} className="mb-6">
                    <h3 className="text-base font-bold text-text-primary mb-3">
                      {props.length}+ flats found in {locality}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {props.map(p => (
                        <PropertyCard key={p.id} property={p} variant="search" />
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <Search size={48} className="mx-auto text-text-muted mb-3" />
                  <p className="font-semibold text-text-primary">No properties found</p>
                  <p className="text-sm text-text-secondary mt-1">Try a different search term</p>
                </div>
              )}
            </>
          ) : (
            <>
              <h3 className="text-base font-bold text-text-primary mb-3">50+ 2BHK flats found in Patia</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {properties.filter(p => p.locality === 'Patia').map(p => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </>
          )}
        </section>

        {/* Filter Sheet */}
        <BottomSheet isOpen={showFilters} onClose={() => setShowFilters(false)} title="Filters">
          <div className="space-y-5">
            <div>
              <p className="text-sm font-semibold mb-2">BHK</p>
              <div className="flex gap-2 flex-wrap">
                {[1, 2, 3, 4].map(bhk => (
                  <button
                    key={bhk}
                    onClick={() => setSelectedBHK(selectedBHK === bhk ? null : bhk)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      selectedBHK === bhk ? 'bg-primary text-white' : 'bg-surface-tertiary text-text-secondary'
                    }`}
                  >
                    {bhk} BHK
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <p className="text-sm font-semibold mb-2">Rent Range</p>
              <div className="flex gap-3">
                <input type="number" placeholder="Min ₹" value={minRent} onChange={e => setMinRent(e.target.value)} className="flex-1 px-3 py-2 border border-border rounded-lg text-sm" />
                <input type="number" placeholder="Max ₹" value={maxRent} onChange={e => setMaxRent(e.target.value)} className="flex-1 px-3 py-2 border border-border rounded-lg text-sm" />
              </div>
            </div>
            
            <div>
              <p className="text-sm font-semibold mb-2">Property Type</p>
              <div className="flex gap-2 flex-wrap">
                {['apartment', 'flat', 'studio', 'villa', 'pg'].map(type => (
                  <button
                    key={type}
                    onClick={() => setPropertyType(propertyType === type ? '' : type)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium capitalize transition-colors cursor-pointer ${
                      propertyType === type ? 'bg-primary text-white' : 'bg-surface-tertiary text-text-secondary'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <p className="text-sm font-semibold mb-2">Furnishing</p>
              <div className="flex gap-2 flex-wrap">
                {['furnished', 'semi-furnished', 'unfurnished'].map(f => (
                  <button
                    key={f}
                    onClick={() => setFurnishing(furnishing === f ? '' : f)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium capitalize transition-colors cursor-pointer ${
                      furnishing === f ? 'bg-primary text-white' : 'bg-surface-tertiary text-text-secondary'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} className="accent-primary" />
              <span className="text-sm font-medium">Verified Only</span>
            </label>
            
            <div className="flex gap-3 pt-2">
              <Button variant="secondary" onClick={clearFilters} className="flex-1">Clear</Button>
              <Button onClick={() => setShowFilters(false)} className="flex-1">Apply Filters</Button>
            </div>
          </div>
        </BottomSheet>

        {/* Sort Sheet */}
        <BottomSheet isOpen={showSort} onClose={() => setShowSort(false)} title="Sort By">
          <div className="space-y-1">
            {[
              { value: 'recommended', label: 'Recommended' },
              { value: 'price-low', label: 'Price: Low to High' },
              { value: 'price-high', label: 'Price: High to Low' },
              { value: 'newest', label: 'Newest First' },
            ].map(option => (
              <button
                key={option.value}
                onClick={() => { setSortBy(option.value); setShowSort(false); }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  sortBy === option.value ? 'bg-primary-50 text-primary' : 'hover:bg-surface-tertiary text-text-primary'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </BottomSheet>
      </div>
    </AppLayout>
  );
};
