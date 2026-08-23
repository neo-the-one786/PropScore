import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Toast } from './components/ui';
import { SplashPage, DemoPage, LoginPage, SignupPage } from './pages/AuthPages';
import { TenantHomePage } from './pages/TenantHome';
import { SearchPage } from './pages/SearchPage';
import { PropertyDetailPage } from './pages/PropertyDetail';
import { ChatListPage, ChatDetailPage } from './pages/ChatPages';
import { TenantProfilePage, ProprietorProfilePage, AgentProfilePage, UserProfilePage } from './pages/ProfilePages';
import { ProprietorDashboard, UnpaidFlatsPage, CreateAgreementPage, AddPropertyPage } from './pages/ProprietorPages';
import { AgentDashboard } from './pages/AgentPages';
import { AIMatchPage, SocialPage, FavouritesPage } from './pages/ExtraPages';

function AppRoutes() {
  const { toast } = useApp();

  return (
    <>
      <Toast message={toast.message} type={toast.type} visible={toast.visible} />
      <Routes>
        {/* Auth */}
        <Route path="/" element={<SplashPage />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Tenant */}
        <Route path="/tenant" element={<TenantHomePage />} />
        <Route path="/tenant/search" element={<SearchPage />} />
        <Route path="/tenant/favourites" element={<FavouritesPage />} />
        <Route path="/tenant/matches" element={<AIMatchPage />} />
        <Route path="/tenant/social" element={<SocialPage />} />
        <Route path="/tenant/profile" element={<TenantProfilePage />} />
        <Route path="/tenant/messages" element={<ChatListPage />} />
        <Route path="/tenant/messages/:id" element={<ChatDetailPage />} />

        {/* Proprietor */}
        <Route path="/proprietor" element={<ProprietorDashboard />} />
        <Route path="/proprietor/properties" element={<ProprietorDashboard />} />
        <Route path="/proprietor/properties/new" element={<AddPropertyPage />} />
        <Route path="/proprietor/flats" element={<ProprietorDashboard />} />
        <Route path="/proprietor/payments" element={<UnpaidFlatsPage />} />
        <Route path="/proprietor/agreements" element={<CreateAgreementPage />} />
        <Route path="/proprietor/profile" element={<ProprietorProfilePage />} />

        {/* Agent */}
        <Route path="/agent" element={<AgentDashboard />} />
        <Route path="/agent/tenants" element={<AgentDashboard />} />
        <Route path="/agent/proprietors" element={<AgentDashboard />} />
        <Route path="/agent/profile" element={<AgentProfilePage />} />

        {/* Shared */}
        <Route path="/property/:id" element={<PropertyDetailPage />} />
        <Route path="/user/:id" element={<UserProfilePage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
