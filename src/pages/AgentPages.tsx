import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, Phone, FileText, AlertCircle, Building, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar, Badge, Button } from '../components/ui';
import { AppLayout } from '../components/Navigation';
import { QuickActionCard } from '../components/PropertyCard';

export const AgentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'Tenants' | 'Proprietor' | 'Requests'>('Tenants');
  const [searchQuery, setSearchQuery] = useState('');

  const tenants = [
    { id: 'shejal', name: 'Shejal Mishra', initials: 'SM', property: '2 BHK Apartment · Patia', status: 'on-time' as const },
    { id: 'amit', name: 'Amit Gosh', initials: 'AG', property: '1 BHK Flat · Kalinga Nagar', status: 'due-soon' as const, dueIn: 5 },
    { id: 'sohan', name: 'Sohan Patnaik', initials: 'SP', property: 'Studio Apartment · Saheed Nagar', status: 'on-time' as const },
    { id: 'pallavi', name: 'Pallavi Mohanty', initials: 'PM', property: '1 BHK Flat · Patia', status: 'due-soon' as const, dueIn: 2 },
  ];

  const proprietors = [
    { id: 'anushka', name: 'Anushka Sharma', initials: 'AS', properties: 12, location: 'Bhubaneswar' },
    { id: 'owner2', name: 'Rajesh Kumar', initials: 'RK', properties: 5, location: 'Bhubaneswar' },
    { id: 'owner3', name: 'Deepa Nair', initials: 'DN', properties: 8, location: 'Bhubaneswar' },
  ];

  const requests = [
    { id: 'r1', name: 'Rahul Kumar', type: 'New Tenant', description: 'Looking for 2 BHK in Patia', time: '1 hour ago' },
    { id: 'r2', name: 'Priya Singh', type: 'Property Listing', description: 'Wants to list 3 BHK in Kalinga Nagar', time: '3 hours ago' },
    { id: 'r3', name: 'Vikash Patel', type: 'Rental Query', description: 'Budget: ₹10,000-15,000 in Saheed Nagar', time: 'Yesterday' },
  ];

  return (
    <AppLayout>
      <div className="animate-fadeIn min-h-screen bg-surface-secondary">
        {/* Search */}
        <div className="px-5 pt-6 md:px-0">
          <div className="relative flex items-center bg-white border border-border/50 rounded-full shadow-sm overflow-hidden p-1">
            <div className="pl-3 pr-2 flex-shrink-0">
              <Search size={20} className="text-primary" strokeWidth={2} />
            </div>
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 py-3 bg-transparent text-sm font-semibold text-text-primary focus:outline-none"
            />
            <div className="pr-1">
              <button className="w-10 h-10 rounded-full bg-surface-secondary flex items-center justify-center cursor-pointer hover:bg-surface-tertiary">
                <SlidersHorizontal size={18} className="text-text-primary" />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex px-5 md:px-0 mt-8 pb-2">
          {(['Tenants', 'Proprietor', 'Requests'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 flex flex-col items-center gap-1.5 pb-3 pt-2 text-sm font-bold transition-colors cursor-pointer relative ${
                activeTab === tab ? 'text-primary' : 'text-text-primary hover:text-text-secondary'
              }`}
            >
              {tab === 'Tenants' && <Building size={20} className="text-primary" strokeWidth={2} />}
              {tab === 'Proprietor' && <div className="text-orange"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></div>}
              {tab === 'Requests' && <FileText size={20} className="text-success" strokeWidth={2} />}
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        <div className="px-5 md:px-0 pb-6 mt-6">
          {activeTab === 'Tenants' && (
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
                    className="w-full flex items-center gap-5 p-5 bg-white rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-all cursor-pointer text-left"
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${avatarColor}`}>
                      {tenant.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-text-primary text-sm">{tenant.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-[11px] font-medium text-text-secondary truncate">{tenant.property}</p>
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
          )}

          {activeTab === 'Proprietor' && (
            <div className="mt-4 space-y-2">
              {proprietors.map(prop => (
                <button
                  key={prop.id}
                  onClick={() => navigate(`/user/${prop.id}`)}
                  className="w-full flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer text-left"
                >
                  <Avatar initials={prop.initials} role="proprietor" size="md" />
                  <div className="flex-1">
                    <p className="font-semibold text-text-primary">{prop.name}</p>
                    <p className="text-xs text-text-secondary mt-0.5">{prop.properties} Properties · {prop.location}</p>
                  </div>
                  <Badge variant="proprietor">Proprietor</Badge>
                  <button
                    onClick={e => { e.stopPropagation(); showToast('Calling...', 'info'); }}
                    className="p-2 hover:bg-surface-tertiary rounded-xl cursor-pointer"
                  >
                    <Phone size={18} className="text-primary" />
                  </button>
                </button>
              ))}
            </div>
          )}

          {activeTab === 'Requests' && (
            <div className="mt-4 space-y-3">
              {requests.map(req => (
                <div key={req.id} className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm">
                  <Avatar initials={req.name[0]} size="md" />
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-text-primary">{req.name}</p>
                    <p className="text-xs text-text-secondary">{req.description}</p>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <QuickActionCard
              icon={<FileText size={20} />}
              title="Create Agreement"
              onClick={() => navigate('/proprietor/agreements')}
              color="bg-primary-50 text-primary"
            />
            <QuickActionCard
              icon={<AlertCircle size={20} />}
              title="Unpaid Flats"
              onClick={() => navigate('/proprietor/payments')}
              color="bg-danger-50 text-danger"
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
};
