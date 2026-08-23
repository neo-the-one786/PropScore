import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, Phone, Plus, FileText, AlertCircle, Building } from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { properties } from '../data/properties';

import { useApp } from '../context/AppContext';
import { Avatar, Badge, Button } from '../components/ui';
import { AppLayout } from '../components/Navigation';
import { QuickActionCard } from '../components/PropertyCard';

// ─── PROPRIETOR DASHBOARD ───
export const ProprietorDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'Properties' | 'Flats' | 'Requests'>('Properties');
  const [searchQuery, setSearchQuery] = useState('');
  
  const myProps = properties.filter(p => p.proprietorId === 'anushka');
  const patiaProps = myProps.filter(p => p.locality === 'Patia');
  const saheedNagarProps = myProps.filter(p => p.locality === 'Saheed Nagar');
  
  const tenants = [
    { id: 'shejal', name: 'Shejal Mishra', initials: 'SM', property: '2 BHK Apartment · Patia', status: 'on-time' as const },
    { id: 'amit', name: 'Amit Gosh', initials: 'AG', property: '1 BHK Flat · Kalinga Nagar', status: 'due-soon' as const, dueIn: 5 },
    { id: 'sohan', name: 'Sohan Patnaik', initials: 'SP', property: 'Studio Apartment · Saheed Nagar', status: 'on-time' as const },
    { id: 'pallavi', name: 'Pallavi Mohanty', initials: 'PM', property: '1 BHK Flat · Patia', status: 'due-soon' as const, dueIn: 2 },
  ];

  const requests = [
    { id: 'r1', name: 'Rahul Kumar', property: '2 BHK at Patia', type: 'Visit Request', time: '2 hours ago' },
    { id: 'r2', name: 'Priya Singh', property: '3 BHK at Kalinga Nagar', type: 'Rental Inquiry', time: '5 hours ago' },
    { id: 'r3', name: 'Vikash Patel', property: '1 BHK at Saheed Nagar', type: 'Visit Request', time: 'Yesterday' },
  ];

  return (
    <AppLayout>
      <div className="animate-fadeIn">
        {/* Search */}
        <div className="px-5 pt-6 md:px-0">
          <div className="relative flex items-center bg-white border-2 border-primary/20 rounded-full shadow-[0_2px_15px_-3px_rgba(6,81,237,0.1)] overflow-hidden p-1">
            <div className="pl-3 pr-2 flex-shrink-0">
              <Search size={20} className="text-primary" strokeWidth={2.5} />
            </div>
            <input
              type="text"
              placeholder="Search tenant, flat, agreement, payment..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 py-3 bg-transparent text-sm font-semibold focus:outline-none text-text-primary"
            />
            <div className="pr-1">
              <button className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center cursor-pointer hover:bg-primary/10">
                <SlidersHorizontal size={18} className="text-primary" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex px-5 md:px-0 mt-6 pb-2">
          {(['Properties', 'Flats', 'Requests'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 flex flex-col items-center gap-1.5 pb-3 pt-2 text-sm font-bold transition-colors cursor-pointer relative ${
                activeTab === tab ? 'text-primary' : 'text-text-primary hover:text-text-secondary'
              }`}
            >
              {tab === 'Properties' && <Building size={20} className="text-primary" strokeWidth={2} />}
              {tab === 'Flats' && <div className="text-orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></div>}
              {tab === 'Requests' && <FileText size={20} className="text-success" strokeWidth={2} />}
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        <div className="px-5 md:px-0 pb-6">
          {/* Properties Tab */}
          {activeTab === 'Properties' && (
            <div className="mt-6 stagger-children">
              {/* Patia properties */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-text-primary text-lg">Property at Patia</h3>
                  <button className="text-sm text-primary font-medium cursor-pointer">See all</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {patiaProps.slice(0, 3).map(p => (
                    <PropertyCard key={p.id} property={p} variant="dashboard" />
                  ))}
                  <button
                    onClick={() => navigate('/proprietor/properties/new')}
                    className="bg-white rounded-2xl border-[3px] border-dashed border-primary/30 flex flex-col items-center justify-center py-6 cursor-pointer hover:bg-primary/5 hover:border-primary/50 transition-colors min-h-[140px] shadow-[0_4px_20px_-5px_rgba(6,81,237,0.1)]"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-3 shadow-sm">
                      <Plus size={24} strokeWidth={2.5} />
                    </div>
                    <p className="text-sm font-bold text-primary">Add Property</p>
                  </button>
                </div>
              </div>

              {/* Saheednagar properties */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-text-primary text-lg">Property at Sahidnagar</h3>
                  <button className="text-sm text-primary font-medium cursor-pointer">See all</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {saheedNagarProps.slice(0, 2).map(p => (
                    <PropertyCard key={p.id} property={p} variant="dashboard" />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Flats Tab */}
          {activeTab === 'Flats' && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-text-primary text-lg">Property at Sahidnagar</h3>
                <button className="text-sm text-primary font-medium cursor-pointer">See all</button>
              </div>
              <div className="space-y-4">
                {tenants.map(tenant => {
                  const isDue = tenant.status === 'due-soon';
                  const avatarColor = tenant.initials === 'SM' ? 'bg-primary/10 text-primary' :
                                      tenant.initials === 'AG' ? 'bg-info/10 text-info' :
                                      tenant.initials === 'SP' ? 'bg-orange/10 text-orange' :
                                      'bg-success/10 text-success';
                  return (
                    <button
                      key={tenant.id}
                      onClick={() => navigate(`/user/${tenant.id}`)}
                      className="w-full flex items-center gap-4 p-4 bg-white rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-all cursor-pointer text-left"
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${avatarColor}`}>
                        {tenant.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-text-primary text-sm">{tenant.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-[11px] text-text-secondary truncate">{tenant.property}</p>
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md whitespace-nowrap ${isDue ? 'bg-orange/10 text-orange' : 'bg-success/10 text-success'}`}>
                            {isDue ? `Due in ${tenant.dueIn} Days` : 'On Time'}
                          </span>
                        </div>
                      </div>
                      <div
                        onClick={e => { e.stopPropagation(); showToast('Calling...', 'info'); }}
                        className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center cursor-pointer hover:bg-primary/10"
                      >
                        <Phone size={16} className="text-primary" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Requests Tab */}
          {activeTab === 'Requests' && (
            <div className="mt-4 space-y-3">
              {requests.map(req => (
                <div key={req.id} className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm">
                  <Avatar initials={req.name[0]} size="md" />
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-text-primary">{req.name}</p>
                    <p className="text-xs text-text-secondary">{req.property}</p>
                    <Badge variant="info" size="sm" className="mt-1">{req.type}</Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-text-muted">{req.time}</p>
                    <div className="flex gap-2 mt-2">
                      <Button size="sm" onClick={() => showToast('Request accepted')}>Accept</Button>
                      <Button size="sm" variant="ghost" onClick={() => showToast('Request declined', 'info')}>Decline</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="px-4 md:px-6 pb-8">
          <h3 className="font-bold text-text-primary mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => navigate('/proprietor/agreements')} className="bg-orange/5 rounded-2xl p-4 flex gap-3 text-left hover:bg-orange/10 transition-colors cursor-pointer border border-orange/10">
              <FileText size={24} className="text-orange flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="text-xs font-bold text-text-primary">Create Agreement</p>
                <p className="text-[10px] text-text-secondary mt-1 leading-snug">Draft new agreement</p>
              </div>
            </button>
            <button onClick={() => navigate('/proprietor/payments')} className="bg-danger/5 rounded-2xl p-4 flex gap-3 text-left hover:bg-danger/10 transition-colors cursor-pointer border border-danger/10">
              <AlertCircle size={24} className="text-danger flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="text-xs font-bold text-text-primary">Unpaid Flats</p>
                <p className="text-[10px] text-text-secondary mt-1 leading-snug">View flats with pending payments</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

// ─── UNPAID FLATS ───
export const UnpaidFlatsPage: React.FC = () => {
  const { showToast } = useApp();
  
  const unpaid = [
    { name: 'Pallavi Mohanty', initials: 'PM', amount: 15000, dueIn: 2, property: '1 BHK Flat · Patia' },
    { name: 'Amit Gosh', initials: 'AG', amount: 10000, dueIn: 5, property: '1 BHK Flat · Kalinga Nagar' },
  ];

  return (
    <AppLayout>
      <div className="px-4 md:px-6 pt-4 animate-fadeIn">
        <h1 className="text-xl font-bold text-text-primary mb-4">Unpaid Flats</h1>
        
        <h3 className="font-semibold text-text-primary mb-3">Due Soon</h3>
        <div className="space-y-3">
          {unpaid.map((item, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <Avatar initials={item.initials} role="proprietor" size="md" />
                <div className="flex-1">
                  <p className="font-semibold text-text-primary">{item.name}</p>
                  <p className="text-xs text-text-secondary">{item.property}</p>
                  <Badge variant="warning" size="sm" className="mt-1">Due in {item.dueIn} Days</Badge>
                </div>
                <p className="text-lg font-bold text-text-primary">₹{item.amount.toLocaleString('en-IN')}</p>
              </div>
              <Button
                fullWidth
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => showToast('Payment reminder sent!')}
              >
                Send Reminder
              </Button>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

// ─── CREATE AGREEMENT ───
export const CreateAgreementPage: React.FC = () => {
  const { showToast } = useApp();
  const [step, setStep] = useState<'form' | 'preview' | 'sent'>('form');
  
  return (
    <AppLayout>
      <div className="px-4 md:px-6 pt-4 animate-fadeIn max-w-2xl mx-auto">
        <h1 className="text-xl font-bold text-text-primary mb-4">
          {step === 'form' ? 'Create Agreement' : step === 'preview' ? 'Agreement Preview' : 'Agreement Sent'}
        </h1>
        
        {step === 'form' && (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <div>
              <label className="text-sm font-medium">Tenant</label>
              <select className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm">
                <option>Shejal Mishra</option>
                <option>Amit Gosh</option>
                <option>Pallavi Mohanty</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Property</label>
              <select className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm">
                <option>2 BHK Apartment - Patia</option>
                <option>1 BHK Flat - Kalinga Nagar</option>
                <option>Studio Apartment - Saheed Nagar</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium">Monthly Rent</label>
                <input type="text" defaultValue="₹15,000" className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium">Security Deposit</label>
                <input type="text" defaultValue="₹45,000" className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium">Start Date</label>
                <input type="date" className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium">End Date</label>
                <input type="date" className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
            </div>
            <Button fullWidth size="lg" onClick={() => setStep('preview')}>
              Generate Agreement
            </Button>
          </div>
        )}

        {step === 'preview' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="text-center mb-6 pb-6 border-b border-border">
              <h2 className="text-xl font-bold text-text-primary">RENTAL AGREEMENT</h2>
              <p className="text-sm text-text-muted mt-1">PropScore.com</p>
            </div>
            
            <div className="space-y-4 text-sm text-text-secondary">
              <p>This Rental Agreement is executed on this day between:</p>
              <p><strong>Landlord:</strong> Anushka Sharma (Proprietor)</p>
              <p><strong>Tenant:</strong> Shejal Mishra</p>
              <p><strong>Property:</strong> 2 BHK Apartment, Plot 45, Patia Square, Near KIIT University, Bhubaneswar, Odisha</p>
              <p><strong>Monthly Rent:</strong> ₹15,000/- (Fifteen Thousand Rupees Only)</p>
              <p><strong>Security Deposit:</strong> ₹45,000/- (Forty-Five Thousand Rupees Only)</p>
              <p><strong>Duration:</strong> 11 Months</p>
              <p className="mt-4">The tenant agrees to pay the monthly rent on or before the 5th day of each month. The security deposit shall be refundable upon vacating the property, subject to deductions for damages, if any.</p>
            </div>
            
            <div className="flex gap-3 mt-8">
              <Button variant="outline" fullWidth onClick={() => showToast('PDF downloaded', 'info')}>
                Download PDF
              </Button>
              <Button fullWidth onClick={() => { setStep('sent'); showToast('Agreement sent to tenant!'); }}>
                Send to Tenant
              </Button>
            </div>
          </div>
        )}

        {step === 'sent' && (
          <div className="bg-white rounded-2xl p-8 shadow-sm text-center animate-scaleIn">
            <div className="w-16 h-16 bg-success-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText size={28} className="text-success" />
            </div>
            <h3 className="text-xl font-bold text-text-primary">Agreement Sent!</h3>
            <p className="text-sm text-text-secondary mt-2">The rental agreement has been sent to Shejal Mishra</p>
            <Badge variant="success" className="mt-3">Sent to Tenant</Badge>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

// ─── ADD PROPERTY ───
export const AddPropertyPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [step, setStep] = useState(1);
  const totalSteps = 7;
  
  const [formData, setFormData] = useState({
    type: 'apartment',
    locality: 'Patia',
    bhk: '2',
    beds: '2',
    baths: '2',
    area: '1000',
    rent: '15000',
    deposit: '45000',
    furnishing: 'semi-furnished',
    description: 'Spacious and well-maintained property in a prime location.',
  });

  const stepTitles = ['Property Type', 'Location', 'Property Details', 'Flat Details', 'Photos', 'Preview', 'Published'];

  const handlePublish = () => {
    setStep(7);
    showToast('Property published successfully!');
  };

  return (
    <AppLayout>
      <div className="px-4 md:px-6 pt-4 animate-fadeIn max-w-2xl mx-auto pb-8">
        <h1 className="text-xl font-bold text-text-primary mb-2">Add Property</h1>
        
        {/* Progress */}
        {step < 7 && (
          <div className="flex items-center gap-1 mb-6">
            {Array.from({ length: totalSteps - 1 }).map((_, i) => (
              <div key={i} className={`flex-1 h-1.5 rounded-full ${i < step ? 'bg-primary' : 'bg-border'}`} />
            ))}
          </div>
        )}

        <p className="text-sm text-text-muted mb-4">Step {Math.min(step, 6)} of 6: {stepTitles[step - 1]}</p>

        {step === 1 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="font-semibold">Select Property Type</h3>
            {['apartment', 'flat', 'studio', 'villa', 'office', 'pg'].map(type => (
              <button
                key={type}
                onClick={() => setFormData({ ...formData, type })}
                className={`w-full p-4 rounded-xl text-left text-sm font-medium capitalize transition-colors cursor-pointer ${
                  formData.type === type ? 'bg-primary-50 border-2 border-primary text-primary' : 'bg-surface-secondary hover:bg-surface-tertiary'
                }`}
              >
                {type}
              </button>
            ))}
            <Button fullWidth size="lg" onClick={() => setStep(2)}>Next</Button>
          </div>
        )}

        {step === 2 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-semibold">Property Location</h3>
            <div>
              <label className="text-sm font-medium">Locality</label>
              <select value={formData.locality} onChange={e => setFormData({ ...formData, locality: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm">
                {['Patia', 'Kalinga Nagar', 'Saheed Nagar', 'Nayapalli', 'Jaydev Vihar', 'Rasulgarh', 'Chandrasekharpur'].map(loc => (
                  <option key={loc}>{loc}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Full Address</label>
              <input type="text" placeholder="Enter full address" className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>
              <Button fullWidth onClick={() => setStep(3)}>Next</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-semibold">Property Details</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium">BHK</label>
                <select value={formData.bhk} onChange={e => setFormData({ ...formData, bhk: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm">
                  {['1', '2', '3', '4'].map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Area (Sqft)</label>
                <input type="number" value={formData.area} onChange={e => setFormData({ ...formData, area: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium">Monthly Rent (₹)</label>
                <input type="number" value={formData.rent} onChange={e => setFormData({ ...formData, rent: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium">Security Deposit (₹)</label>
                <input type="number" value={formData.deposit} onChange={e => setFormData({ ...formData, deposit: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Furnishing</label>
              <select value={formData.furnishing} onChange={e => setFormData({ ...formData, furnishing: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm">
                <option value="furnished">Furnished</option>
                <option value="semi-furnished">Semi-Furnished</option>
                <option value="unfurnished">Unfurnished</option>
              </select>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(2)}>Back</Button>
              <Button fullWidth onClick={() => setStep(4)}>Next</Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-semibold">Flat Details</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium">Bedrooms</label>
                <input type="number" value={formData.beds} onChange={e => setFormData({ ...formData, beds: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium">Bathrooms</label>
                <input type="number" value={formData.baths} onChange={e => setFormData({ ...formData, baths: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full mt-1 px-4 py-2.5 border border-border rounded-xl text-sm resize-none" rows={3} />
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(3)}>Back</Button>
              <Button fullWidth onClick={() => setStep(5)}>Next</Button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-semibold">Property Photos</h3>
            <div className="grid grid-cols-2 gap-3">
              {['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80',
                'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80',
                'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80',
              ].map((img, i) => (
                <div key={i} className="relative rounded-xl overflow-hidden h-24">
                  <img src={img} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                  <Badge variant="success" size="sm" className="absolute top-2 left-2">Demo</Badge>
                </div>
              ))}
              <button className="h-24 border-2 border-dashed border-primary/30 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-primary-50 transition-colors">
                <Plus size={24} className="text-primary" />
                <span className="text-xs text-primary font-medium mt-1">Add Photo</span>
              </button>
            </div>
            <p className="text-xs text-text-muted">Using demo images for prototype</p>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(4)}>Back</Button>
              <Button fullWidth onClick={() => setStep(6)}>Preview</Button>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-semibold">Preview Your Listing</h3>
            <div className="h-40 rounded-xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80" alt="Preview" className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-text-primary">{formData.bhk} BHK {formData.type}</h4>
              <p className="text-sm text-text-secondary">{formData.locality}, Bhubaneswar</p>
              <p className="text-xl font-bold text-primary mt-2">₹{parseInt(formData.rent).toLocaleString('en-IN')}/month</p>
              <div className="flex gap-4 mt-2 text-sm text-text-muted">
                <span>{formData.beds} Bed</span>
                <span>{formData.baths} Bath</span>
                <span>{formData.area} Sqft</span>
                <span className="capitalize">{formData.furnishing}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setStep(5)}>Back</Button>
              <Button fullWidth onClick={handlePublish}>Publish Property</Button>
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="bg-white rounded-2xl p-8 shadow-sm text-center animate-scaleIn">
            <div className="w-16 h-16 bg-success-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building size={28} className="text-success" />
            </div>
            <h3 className="text-xl font-bold text-text-primary">Property Published!</h3>
            <p className="text-sm text-text-secondary mt-2">Your property is now live on PropScore.com</p>
            <div className="flex gap-3 mt-6">
              <Button variant="outline" fullWidth onClick={() => navigate('/proprietor')}>Go to Dashboard</Button>
              <Button fullWidth onClick={() => { setStep(1); }}>Add Another</Button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
};
