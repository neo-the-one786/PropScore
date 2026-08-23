import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, Share2, ArrowLeft, MapPin, Bed, Bath, Maximize, Shield, Star, ChevronRight, Phone, MessageCircle, Calendar, Wifi, Car, Zap, Droplets, Lock, Dumbbell } from 'lucide-react';
import { getPropertyById, properties } from '../data/properties';
import { getUserById } from '../data/users';
import { PropertyCard, TrustScore } from '../components/PropertyCard';
import { useApp } from '../context/AppContext';
import { Badge, Button, Modal, Avatar } from '../components/ui';

export const PropertyDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleFavourite, isFavourite, showToast, isGuest } = useApp();
  const [currentImage, setCurrentImage] = useState(0);
  const [showSchedule, setShowSchedule] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [visitScheduled, setVisitScheduled] = useState(false);
  
  const property = getPropertyById(id || '');
  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-bold">Property not found</p>
          <Button onClick={() => navigate(-1)} className="mt-4">Go Back</Button>
        </div>
      </div>
    );
  }

  const proprietor = getUserById(property.proprietorId);
  const agent = property.agentId ? getUserById(property.agentId) : null;
  const fav = isFavourite(property.id);
  const similarProps = properties.filter(p => p.id !== property.id && (p.locality === property.locality || p.bhk === property.bhk)).slice(0, 4);

  const amenityIcons: Record<string, React.ReactNode> = {
    'WiFi': <Wifi size={16} />,
    'Parking': <Car size={16} />,
    'Power Backup': <Zap size={16} />,
    'Water Supply': <Droplets size={16} />,
    'Security': <Lock size={16} />,
    'Lift': <ChevronRight size={16} />,
    'Gym': <Dumbbell size={16} />,
  };

  const handleFav = () => {
    if (isGuest) { showToast('Please login to save favourites', 'warning'); return; }
    toggleFavourite(property.id);
    showToast(fav ? 'Removed from favourites' : 'Property added to favourites');
  };

  const handleContact = () => {
    if (isGuest) { showToast('Please login to contact', 'warning'); return; }
    navigate('/tenant/messages/conv-1');
  };

  const handleScheduleVisit = () => {
    setVisitScheduled(true);
    showToast('Visit scheduled successfully!');
    setTimeout(() => setShowSchedule(false), 1500);
  };

  return (
    <div className="min-h-screen bg-surface-secondary pb-24 md:pb-8">
      {/* Image Gallery */}
      <div className="relative">
        <div className="h-64 md:h-96 overflow-hidden">
          <img
            src={property.images[currentImage]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
        
        {/* Top actions */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
          <button onClick={() => navigate(-1)} className="p-2 bg-white/90 rounded-full shadow cursor-pointer">
            <ArrowLeft size={20} />
          </button>
          <div className="flex gap-2">
            <button onClick={handleFav} className="p-2 bg-white/90 rounded-full shadow cursor-pointer">
              <Heart size={20} fill={fav ? '#dc2626' : 'none'} className={fav ? 'text-danger' : ''} />
            </button>
            <button onClick={() => setShowShare(true)} className="p-2 bg-white/90 rounded-full shadow cursor-pointer">
              <Share2 size={20} />
            </button>
          </div>
        </div>
        
        {/* Badges */}
        <div className="absolute bottom-4 left-4 flex gap-2">
          {property.verified && <Badge variant="success"><Shield size={12} className="mr-1" />Verified</Badge>}
          {property.featured && <Badge variant="info">Featured</Badge>}
          <Badge variant="muted">📷 {property.images.length} Photos</Badge>
          <Badge variant="muted">🎥 Video</Badge>
        </div>
        
        {/* Image dots */}
        <div className="absolute bottom-4 right-4 flex gap-1.5">
          {property.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImage(i)}
              className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${i === currentImage ? 'bg-white' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-2 px-4 mt-3 overflow-x-auto hide-scrollbar">
        {property.images.map((img, i) => (
          <button
            key={i}
            onClick={() => setCurrentImage(i)}
            className={`w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer border-2 transition-colors ${
              i === currentImage ? 'border-primary' : 'border-transparent'
            }`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Main Info */}
        <div className="px-4 md:px-6 mt-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h1 className="text-2xl font-bold text-text-primary">{property.title}</h1>
            <p className="text-sm text-text-secondary flex items-center gap-1 mt-1">
              <MapPin size={14} /> {property.address}
            </p>
            
            <div className="flex items-baseline gap-2 mt-3">
              <span className="text-3xl font-bold text-primary">₹{property.rent.toLocaleString('en-IN')}</span>
              <span className="text-text-muted">/month</span>
            </div>
            <p className="text-sm text-text-muted mt-1">Deposit: ₹{property.deposit.toLocaleString('en-IN')}</p>
            
            <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-border">
              <div className="text-center">
                <div className="flex justify-center"><Bed size={18} className="text-primary" /></div>
                <p className="text-sm font-semibold mt-1">{property.beds}</p>
                <p className="text-xs text-text-muted">Beds</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center"><Bath size={18} className="text-primary" /></div>
                <p className="text-sm font-semibold mt-1">{property.baths}</p>
                <p className="text-xs text-text-muted">Baths</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center"><Maximize size={18} className="text-primary" /></div>
                <p className="text-sm font-semibold mt-1">{property.area}</p>
                <p className="text-xs text-text-muted">Sqft</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center text-xs font-bold text-primary bg-primary-50 rounded-md px-2 py-0.5">{property.furnishing === 'furnished' ? 'Full' : property.furnishing === 'semi-furnished' ? 'Semi' : 'No'}</div>
                <p className="text-xs text-text-muted mt-1">Furnishing</p>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="px-4 md:px-6 mt-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-text-primary mb-2">Description</h3>
            <p className="text-sm text-text-secondary leading-relaxed">{property.description}</p>
            
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-border text-sm">
              <div><span className="text-text-muted">Floor:</span> <span className="font-medium">{property.floor} of {property.totalFloors}</span></div>
              <div><span className="text-text-muted">Facing:</span> <span className="font-medium">{property.facing}</span></div>
              <div><span className="text-text-muted">Parking:</span> <span className="font-medium">{property.parking ? 'Yes' : 'No'}</span></div>
              <div><span className="text-text-muted">Type:</span> <span className="font-medium capitalize">{property.type}</span></div>
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="px-4 md:px-6 mt-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-text-primary mb-3">Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {property.amenities.map(amenity => (
                <div key={amenity} className="flex items-center gap-2 text-sm text-text-secondary">
                  <span className="text-primary">{amenityIcons[amenity] || <Shield size={16} />}</span>
                  {amenity}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Owner */}
        {proprietor && (
          <div className="px-4 md:px-6 mt-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-text-primary mb-3">Proprietor</h3>
              <button
                onClick={() => navigate(`/user/${proprietor.id}`)}
                className="flex items-center gap-3 w-full text-left cursor-pointer"
              >
                <Avatar initials={proprietor.initials} role="proprietor" size="md" verified={proprietor.verified} />
                <div className="flex-1">
                  <p className="font-semibold text-text-primary">{proprietor.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Badge variant="proprietor">Proprietor</Badge>
                    {proprietor.verified && <Badge variant="success">Verified</Badge>}
                  </div>
                </div>
                <TrustScore score={proprietor.trustScore} size="sm" showLabel={false} />
              </button>
              
              {agent && (
                <button
                  onClick={() => navigate(`/user/${agent.id}`)}
                  className="flex items-center gap-3 w-full text-left mt-4 pt-4 border-t border-border cursor-pointer"
                >
                  <Avatar initials={agent.initials} role="agent" size="md" verified={agent.verified} />
                  <div className="flex-1">
                    <p className="font-semibold text-text-primary">{agent.name}</p>
                    <Badge variant="agent">Agent</Badge>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-text-muted">
                    <Star size={14} className="text-warning fill-warning" />{agent.rating}
                  </div>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Similar Properties */}
        {similarProps.length > 0 && (
          <div className="px-4 md:px-6 mt-4 pb-4">
            <h3 className="font-bold text-text-primary mb-3">Similar Properties</h3>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 md:grid md:grid-cols-2 lg:grid-cols-4">
              {similarProps.map(p => (
                <div key={p.id} className="min-w-[260px] md:min-w-0">
                  <PropertyCard property={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 z-40 md:max-w-4xl md:mx-auto">
        <div className="flex gap-3 max-w-4xl mx-auto">
          <button onClick={() => setShowCallModal(true)} className="p-3 border border-border rounded-xl hover:bg-surface-tertiary transition-colors cursor-pointer">
            <Phone size={20} className="text-primary" />
          </button>
          <button onClick={handleContact} className="p-3 border border-border rounded-xl hover:bg-surface-tertiary transition-colors cursor-pointer">
            <MessageCircle size={20} className="text-primary" />
          </button>
          <Button className="flex-1" size="lg" onClick={handleContact}>
            Contact Proprietor
          </Button>
          <Button variant="outline" size="lg" onClick={() => setShowSchedule(true)}>
            <Calendar size={18} /> Schedule Visit
          </Button>
        </div>
      </div>

      {/* Schedule Visit Modal */}
      <Modal isOpen={showSchedule} onClose={() => { setShowSchedule(false); setVisitScheduled(false); }} title={visitScheduled ? undefined : 'Schedule a Visit'}>
        {visitScheduled ? (
          <div className="text-center py-6 animate-scaleIn">
            <div className="w-16 h-16 bg-success-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar size={28} className="text-success" />
            </div>
            <h3 className="text-xl font-bold text-text-primary">Visit Scheduled!</h3>
            <p className="text-sm text-text-secondary mt-2">Your visit has been confirmed</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-text-primary">Date</label>
              <input type="date" value={visitDate} onChange={e => setVisitDate(e.target.value)} className="w-full mt-1 px-4 py-3 border border-border rounded-xl text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium text-text-primary">Time</label>
              <input type="time" value={visitTime} onChange={e => setVisitTime(e.target.value)} className="w-full mt-1 px-4 py-3 border border-border rounded-xl text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium text-text-primary">Message (optional)</label>
              <textarea placeholder="Any specific requirements..." className="w-full mt-1 px-4 py-3 border border-border rounded-xl text-sm resize-none" rows={3} />
            </div>
            <Button fullWidth size="lg" onClick={handleScheduleVisit}>Confirm Visit</Button>
          </div>
        )}
      </Modal>

      {/* Share Modal */}
      <Modal isOpen={showShare} onClose={() => setShowShare(false)} title="Share Property">
        <div className="grid grid-cols-4 gap-4">
          {['WhatsApp', 'Facebook', 'Twitter', 'Copy Link'].map(platform => (
            <button
              key={platform}
              onClick={() => { showToast('Link copied to clipboard!'); setShowShare(false); }}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-surface-tertiary cursor-pointer"
            >
              <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary">
                <Share2 size={20} />
              </div>
              <span className="text-xs font-medium text-text-secondary">{platform}</span>
            </button>
          ))}
        </div>
      </Modal>

      {/* Call Modal */}
      <Modal isOpen={showCallModal} onClose={() => setShowCallModal(false)} title="Call Proprietor">
        <div className="text-center py-4">
          <Avatar initials={proprietor?.initials || 'U'} role="proprietor" size="lg" verified className="mx-auto" />
          <p className="font-bold text-lg mt-3">{proprietor?.name}</p>
          <p className="text-sm text-text-muted">{proprietor?.phone}</p>
          <div className="flex gap-3 mt-6">
            <Button fullWidth variant="outline" onClick={() => setShowCallModal(false)}>Cancel</Button>
            <Button fullWidth onClick={() => { showToast('Calling...', 'info'); setShowCallModal(false); }}>
              <Phone size={16} /> Call Now
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
