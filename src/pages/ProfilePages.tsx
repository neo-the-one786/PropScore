import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Share2, Star, Shield, CheckCircle, ChevronRight, MapPin, Briefcase, GraduationCap, Home, Bell, MoreVertical, Building, Users, TrendingUp, DollarSign, SlidersHorizontal } from 'lucide-react';
import { getUserById } from '../data/users';
import { properties } from '../data/properties';
import { getReviewsForUser } from '../data/localities';
import { PropertyCard, TrustScore, MetricCard } from '../components/PropertyCard';
import { useApp } from '../context/AppContext';
import { Avatar, Badge, Button, Modal } from '../components/ui';
import { AppLayout } from '../components/Navigation';

// ─── SHARED PROFILE VIEW ───
const ProfileView: React.FC<{ userId: string; isOwn?: boolean }> = ({ userId, isOwn = false }) => {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState('Overview');
  const [showVerification, setShowVerification] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  
  const user = getUserById(userId);
  if (!user) return <div className="p-8 text-center">User not found</div>;
  
  const userProps = properties.filter(p => p.proprietorId === userId);
  const reviews = getReviewsForUser(userId);
  
  const roleBadge = user.role === 'tenant' ? 'tenant' : user.role === 'proprietor' ? 'proprietor' : 'agent';
  const roleLabel = user.role === 'tenant' ? 'Tenant' : user.role === 'proprietor' ? 'Proprietor' : user.role === 'agent' ? 'Verified Property Agent' : 'User';

  const tabs = user.role === 'tenant'
    ? ['Overview', 'Preferences', 'Activity', 'Reviews']
    : user.role === 'agent'
    ? ['Overview', 'Listings', 'Activity', 'Reviews']
    : ['Overview', 'Properties', 'Activity', 'Reviews'];
  
  const verifications = user.role === 'agent'
    ? ['Identity Verified', 'Mobile Verified', 'Email Verified', 'Professional Verified', 'Payment History Verified', 'Background Verified']
    : user.role === 'tenant'
    ? ['Identity Verified', 'Mobile Verified', 'Email Verified', 'Payment History Verified', 'Rental History Verified', 'Background Verified']
    : ['Identity Verified', 'Mobile Verified', 'Email Verified', 'Property Verified', 'Payment History Verified', 'Background Verified'];

  return (
    <div className="animate-fadeIn">
      {/* Cover & Avatar */}
      <div className="relative">
        <div className="h-40 md:h-48 bg-gradient-to-r from-navy via-primary-dark to-navy overflow-hidden">
          <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80" alt="Cover" className="w-full h-full object-cover opacity-60" />
        </div>
        
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
          <button onClick={() => navigate(-1)} className="p-2 bg-transparent rounded-full cursor-pointer">
            <ArrowLeft size={24} className="text-white" />
          </button>
          <div className="flex gap-3">
            <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center cursor-pointer relative shadow-sm">
              <Bell size={20} className="text-text-primary" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger text-white text-[9px] font-bold rounded-full flex items-center justify-center border border-white">3</span>
            </button>
            <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center cursor-pointer shadow-sm">
              <MoreVertical size={20} className="text-text-primary" />
            </button>
          </div>
        </div>
        
        <div className="absolute -bottom-14 left-4 md:left-8">
          <div className="rounded-full border-4 border-white overflow-hidden bg-white">
            <Avatar initials={user.initials} size="xl" role={user.role} verified={user.verified} />
          </div>
        </div>
      </div>

      <div className="px-5 md:px-0 pt-16 pb-8">
        {/* Name & Actions */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold capitalize ${
                user.role === 'agent' ? 'bg-primary/10 text-primary' :
                user.role === 'proprietor' ? 'bg-orange/10 text-orange' :
                'bg-info/10 text-info'
              }`}>
                {user.role}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
              {user.name}
              {user.verified && <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center"><CheckCircle size={12} className="text-white" /></div>}
            </h1>
            {user.role === 'agent' && <p className="text-sm text-text-secondary mt-1">{roleLabel}</p>}
            <p className="text-sm text-text-secondary mt-1">
               Bhubaneswar, Odisha
            </p>
            {user.verified && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 bg-success/10 rounded-md">
                <CheckCircle size={12} className="text-success" />
                <span className="text-[10px] font-bold text-success uppercase">Identity Verified</span>
              </div>
            )}
          </div>
          
          {isOwn && (
            <div className="flex gap-2 w-full md:w-auto">
              <button onClick={() => setShowEditProfile(true)} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-primary/20 text-primary font-bold text-sm rounded-xl hover:bg-primary/5 transition-colors cursor-pointer">
                <Edit size={16} /> Edit Profile
              </button>
              <button onClick={() => { showToast('Profile link copied!'); }} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-white font-bold text-sm rounded-xl hover:bg-primary-dark transition-colors cursor-pointer shadow-md shadow-primary/20">
                <Share2 size={16} /> Share Profile
              </button>
            </div>
          )}
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-4 gap-2 mt-5">
          <MetricCard
            icon={<Star size={18} className="text-warning fill-warning" />}
            value={`${user.rating} / 5`}
            label="Rating"
            subLabel={`${user.reviewCount} Reviews`}
          />
          <MetricCard
            icon={<Shield size={18} />}
            value={user.trustScore}
            label="Trust Score"
            subLabel="Excellent"
            color="text-success"
          />
          <MetricCard
            icon={<Users size={18} />}
            value={user.connections}
            label="Connections"
            subLabel="View All"
          />
          {user.role === 'tenant' ? (
            <MetricCard
              icon={<TrendingUp size={18} />}
              value={`${user.paymentScore || 0} /100`}
              label="Payment Score"
              subLabel="Excellent"
            />
          ) : (
            <MetricCard
              icon={<Building size={18} />}
              value={user.listings || user.totalListings || 0}
              label="Listings"
              subLabel="View All"
            />
          )}
        </div>

        {/* Tabs */}
        <div className="flex justify-between mt-8 border-b border-border">
          {tabs.map(tab => {
            let Icon = null;
            if (tab === 'Overview') Icon = <div className="grid grid-cols-2 gap-0.5"><div className="w-1.5 h-1.5 border border-current rounded-sm"></div><div className="w-1.5 h-1.5 border border-current rounded-sm"></div><div className="w-1.5 h-1.5 border border-current rounded-sm"></div><div className="w-1.5 h-1.5 border border-current rounded-sm"></div></div>;
            else if (tab === 'Listings' || tab === 'Properties') Icon = <Building size={16} />;
            else if (tab === 'Preferences') Icon = <SlidersHorizontal size={16} />;
            else if (tab === 'Activity') Icon = <CheckCircle size={16} />;
            else if (tab === 'Reviews') Icon = <div className="relative"><span className="w-4 h-3.5 border-2 border-current rounded-md block"></span><span className="w-1.5 h-1.5 border-b-2 border-r-2 border-current absolute -bottom-0.5 left-1 rotate-45 bg-white"></span></div>;

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 flex flex-col items-center justify-center gap-1.5 pb-3 text-xs font-bold transition-colors cursor-pointer relative ${
                  activeTab === tab
                    ? 'text-primary'
                    : 'text-text-muted hover:text-text-secondary'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {Icon}
                  {tab}
                </div>
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[60px] h-0.5 bg-primary rounded-t-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-5 stagger-children">
          {activeTab === 'Overview' && (
            <>
              {/* Trust & Verification */}
              <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-border/50 mb-4">
                <h3 className="font-bold text-text-primary mb-4">Trust & Verification</h3>
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <div className="flex flex-col items-center">
                    <div className="relative w-24 h-28 flex items-center justify-center">
                      <Shield size={96} className="text-primary/10 absolute inset-0" fill="currentColor" />
                      <Shield size={96} className="text-primary absolute inset-0" strokeWidth={1} />
                      <div className="z-10 text-center mt-2">
                        <span className="text-3xl font-bold text-primary leading-none block">{user.trustScore}</span>
                      </div>
                    </div>
                    <p className="font-bold text-text-primary text-sm mt-3">Trust Score</p>
                    <span className="text-[10px] font-bold text-success bg-success/10 px-2 py-0.5 rounded mt-1">Excellent</span>
                  </div>
                  
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
                    {verifications.map(v => (
                      <div key={v} className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-success flex items-center justify-center flex-shrink-0">
                          <CheckCircle size={12} className="text-white" />
                        </div>
                        <span className="text-xs font-medium text-text-primary">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button onClick={() => setShowVerification(true)} className="flex items-center gap-1 text-xs text-primary font-bold mt-5 cursor-pointer w-full justify-center md:justify-start pt-4 border-t border-border/50">
                  View All Verification Details <ChevronRight size={16} />
                </button>
              </div>

              {/* About */}
              <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                <h3 className="font-bold text-text-primary mb-2">About Me</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{user.about}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-5 pt-5 border-t border-border">
                  {user.role === 'tenant' && (
                    <>
                      {user.occupation && (
                        <div className="flex items-center gap-2 text-sm">
                          <Briefcase size={16} className="text-text-muted" />
                          <div><p className="font-medium">{user.occupation}</p><p className="text-xs text-text-muted">{user.company}</p></div>
                        </div>
                      )}
                      {user.education && (
                        <div className="flex items-center gap-2 text-sm">
                          <GraduationCap size={16} className="text-text-muted" />
                          <div><p className="font-medium">{user.education}</p><p className="text-xs text-text-muted">{user.university}</p></div>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin size={16} className="text-text-muted" />
                        <div><p className="font-medium">From</p><p className="text-xs text-text-muted">Rourkela, Odisha</p></div>
                      </div>
                    </>
                  )}
                  {user.role === 'proprietor' && (
                    <>
                      <div className="flex items-center gap-2 text-sm">
                        <Home size={16} className="text-text-muted" />
                        <div><p className="font-medium">Residential Properties</p><p className="text-xs text-text-muted">{user.propertyTypes}</p></div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Briefcase size={16} className="text-text-muted" />
                        <div><p className="font-medium">Member Since</p><p className="text-xs text-text-muted">{user.memberSince}</p></div>
                      </div>
                    </>
                  )}
                  {user.role === 'agent' && (
                    <>
                      <div className="flex items-center gap-2 text-sm">
                        <Briefcase size={16} className="text-text-muted" />
                        <div><p className="font-medium">Specialization</p><p className="text-xs text-text-muted">{user.specialization}</p></div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <TrendingUp size={16} className="text-text-muted" />
                        <div><p className="font-medium">Experience</p><p className="text-xs text-text-muted">{user.experience}</p></div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin size={16} className="text-text-muted" />
                        <div><p className="font-medium">Service Areas</p><p className="text-xs text-text-muted">{user.serviceAreas?.join(', ')}</p></div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Tenant: Current Flat */}
              {user.role === 'tenant' && user.currentFlat && (
                <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-text-primary">Current Flat</h3>
                    <button className="text-sm text-primary font-medium cursor-pointer">View Details</button>
                  </div>
                  <div className="flex gap-3">
                    <img src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=200&q=80" alt="Flat" className="w-24 h-20 rounded-xl object-cover" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-text-primary">2 BHK Apartment</p>
                        <Badge variant="success" size="sm">Verified</Badge>
                      </div>
                      <p className="text-xs text-text-secondary flex items-center gap-1 mt-0.5"><MapPin size={11} /> Patia, Bhubaneswar</p>
                      <p className="text-xs text-text-secondary mt-0.5">Rent: <span className="font-semibold text-text-primary">₹15,000</span>/month</p>
                      <p className="text-xs text-text-muted">Since Feb 2024</p>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 relative">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 40 40">
                          <circle cx="20" cy="20" r="16" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                          <circle cx="20" cy="20" r="16" fill="none" stroke="#7c3aed" strokeWidth="3" strokeDasharray={`${2 * Math.PI * 16}`} strokeDashoffset="0" strokeLinecap="round" />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-purple">100%</span>
                      </div>
                      <p className="text-[9px] text-text-muted mt-1">Rent Payments<br/>On-Time</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tenant: Education */}
              {user.role === 'tenant' && (
                <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-text-primary">Education & Credentials</h3>
                    <button className="text-sm text-primary font-medium cursor-pointer">View All</button>
                  </div>
                  <div className="flex gap-3 overflow-x-auto hide-scrollbar">
                    {[
                      { degree: 'B.Tech Computer Science', school: 'KIIT University', year: '2014 - 2018', verified: true },
                      { degree: 'XII - Science', school: 'DAV Public School', year: '2012 - 2014', verified: true },
                      { degree: 'X - CBSE', school: 'DAV Public School', year: '2010 - 2012', verified: true },
                    ].map((edu, i) => (
                      <div key={i} className="min-w-[160px] bg-surface-secondary rounded-xl p-3 text-center">
                        <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-2">
                          <GraduationCap size={18} className="text-primary" />
                        </div>
                        <p className="text-xs font-semibold text-text-primary">{edu.degree}</p>
                        <p className="text-[10px] text-text-muted">{edu.school}</p>
                        <p className="text-[10px] text-text-muted">{edu.year}</p>
                        {edu.verified && <Badge variant="success" size="sm" className="mt-1">Verified</Badge>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Proprietor/Agent: Listings */}
              {(user.role === 'proprietor' || user.role === 'agent') && (
                <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-text-primary">My Listings</h3>
                    <button className="text-sm text-primary font-medium cursor-pointer">View All</button>
                  </div>
                  <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1">
                    {(userProps.length > 0 ? userProps : properties).slice(0, 4).map(p => (
                      <PropertyCard key={p.id} property={p} variant="compact" />
                    ))}
                  </div>
                </div>
              )}

              {/* Proprietor: Portfolio */}
              {user.role === 'proprietor' && (
                <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                  <h3 className="font-bold text-text-primary mb-3">Property Portfolio</h3>
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { icon: <Home size={18} />, value: user.totalProperties || 12, label: 'Total Properties' },
                      { icon: <Home size={18} />, value: user.occupiedProperties || 8, label: 'Occupied' },
                      { icon: <Home size={18} />, value: user.vacantProperties || 4, label: 'Vacant' },
                      { icon: <DollarSign size={18} />, value: user.monthlyRent || '₹2.4L', label: 'Monthly Rent' },
                    ].map((stat, i) => (
                      <div key={i} className="text-center p-3 bg-surface-secondary rounded-xl">
                        <span className="text-primary">{stat.icon}</span>
                        <p className="text-lg font-bold text-text-primary mt-1">{stat.value}</p>
                        <p className="text-[10px] text-text-muted">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Agent: Performance */}
              {user.role === 'agent' && (
                <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                  <h3 className="font-bold text-text-primary mb-3">Performance</h3>
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { icon: <Home size={18} />, value: user.totalListings || 48, label: 'Total Listings' },
                      { icon: <TrendingUp size={18} />, value: user.dealsClosed || 126, label: 'Deals Closed' },
                      { icon: <CheckCircle size={18} />, value: user.successRate || '98%', label: 'Success Rate' },
                      { icon: <DollarSign size={18} />, value: user.totalDeals || '₹1.8Cr', label: 'Total Deals' },
                    ].map((stat, i) => (
                      <div key={i} className="text-center p-3 bg-surface-secondary rounded-xl">
                        <span className="text-primary">{stat.icon}</span>
                        <p className="text-lg font-bold text-text-primary mt-1">{stat.value}</p>
                        <p className="text-[10px] text-text-muted">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reviews */}
              <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-text-primary">Recent Reviews</h3>
                  <button className="text-sm text-primary font-medium cursor-pointer">View All</button>
                </div>
                {reviews.length > 0 ? reviews.slice(0, 3).map(review => (
                  <div key={review.id} className="flex gap-3 py-3 border-b border-border last:border-0">
                    <Avatar initials={review.reviewerName[0]} size="sm" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-text-primary">{review.reviewerName}</p>
                          <p className="text-xs text-text-muted">{review.reviewerRole}</p>
                        </div>
                        <p className="text-xs text-text-muted">{review.date}</p>
                      </div>
                      <div className="flex gap-0.5 mt-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={12} fill={i < review.rating ? '#f59e0b' : 'none'} className={i < review.rating ? 'text-warning' : 'text-border'} />
                        ))}
                      </div>
                      <p className="text-sm text-text-secondary mt-1">{review.text}</p>
                    </div>
                  </div>
                )) : (
                  <p className="text-sm text-text-muted text-center py-4">No reviews yet</p>
                )}
              </div>
            </>
          )}

          {(activeTab === 'Properties' || activeTab === 'Listings') && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {(userProps.length > 0 ? userProps : properties.slice(0, 6)).map(p => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}

          {activeTab === 'Activity' && (
            <div className="bg-white rounded-2xl p-5 shadow-sm text-center">
              <p className="text-sm text-text-muted">Activity timeline coming soon</p>
            </div>
          )}

          {activeTab === 'Reviews' && (
            <div className="space-y-3">
              {reviews.map(review => (
                <div key={review.id} className="bg-white rounded-2xl p-5 shadow-sm border border-border/50">
                  <div className="flex items-center gap-3">
                    <Avatar initials={review.reviewerName[0]} size="sm" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{review.reviewerName}</p>
                      <p className="text-xs text-text-muted">{review.reviewerRole}</p>
                    </div>
                    <p className="text-xs text-text-muted">{review.date}</p>
                  </div>
                  <div className="flex gap-0.5 mt-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill={i < review.rating ? '#f59e0b' : 'none'} className={i < review.rating ? 'text-warning' : 'text-border'} />
                    ))}
                  </div>
                  <p className="text-sm text-text-secondary mt-2">{review.text}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Preferences' && (
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-text-primary mb-3">Housing Preferences</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-text-muted">Budget</span><span className="font-medium">₹10,000 - ₹20,000/month</span></div>
                <div className="flex justify-between"><span className="text-text-muted">BHK</span><span className="font-medium">2 BHK</span></div>
                <div className="flex justify-between"><span className="text-text-muted">Preferred Areas</span><span className="font-medium">Patia, Kalinga Nagar</span></div>
                <div className="flex justify-between"><span className="text-text-muted">Furnishing</span><span className="font-medium">Semi-Furnished</span></div>
                <div className="flex justify-between"><span className="text-text-muted">Move-in Date</span><span className="font-medium">1st June 2025</span></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Verification Modal */}
      <Modal isOpen={showVerification} onClose={() => setShowVerification(false)} title="Verification Details">
        <div className="space-y-3">
          {verifications.map(v => (
            <div key={v} className="flex items-center gap-3 p-3 bg-success-50 rounded-xl">
              <CheckCircle size={20} className="text-success" />
              <div>
                <p className="text-sm font-medium text-text-primary">{v}</p>
                <p className="text-xs text-text-muted">Verified on May 2025</p>
              </div>
            </div>
          ))}
        </div>
      </Modal>

      {/* Edit Profile Modal */}
      <Modal isOpen={showEditProfile} onClose={() => setShowEditProfile(false)} title="Edit Profile" size="lg">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Name</label>
            <input defaultValue={user.name} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
          </div>
          <div>
            <label className="text-sm font-medium">About</label>
            <textarea defaultValue={user.about} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm resize-none" rows={3} />
          </div>
          {user.role === 'tenant' && (
            <>
              <div>
                <label className="text-sm font-medium">Occupation</label>
                <input defaultValue={user.occupation} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium">Preferred Locations</label>
                <input defaultValue="Patia, Kalinga Nagar" className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium">Budget</label>
                <input defaultValue="₹10,000 - ₹20,000" className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
            </>
          )}
          <Button fullWidth onClick={() => { setShowEditProfile(false); showToast('Profile updated successfully!'); }}>
            Save Changes
          </Button>
        </div>
      </Modal>
    </div>
  );
};

// ─── PAGE WRAPPERS ───
export const TenantProfilePage: React.FC = () => {
  const { user } = useApp();
  return <AppLayout><ProfileView userId={user?.id || 'akshat'} isOwn /></AppLayout>;
};

export const ProprietorProfilePage: React.FC = () => {
  const { user } = useApp();
  return <AppLayout><ProfileView userId={user?.id || 'anushka'} isOwn /></AppLayout>;
};

export const AgentProfilePage: React.FC = () => {
  const { user } = useApp();
  return <AppLayout><ProfileView userId={user?.id || 'monalisha'} isOwn /></AppLayout>;
};

export const UserProfilePage: React.FC = () => {
  const { id } = useParams();
  return <AppLayout><ProfileView userId={id || ''} /></AppLayout>;
};
