import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import ProfileMenu from './components/ProfileMenu';
import BottomNav from './components/BottomNav';
import { SettingsProvider } from './context/SettingsContext';

// Lazy Load Pages
const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const VerifyEmail = lazy(() => import('./pages/VerifyEmail'));
const VerifyContact = lazy(() => import('./pages/VerifyContact'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Vault = lazy(() => import('./pages/Vault'));
const DigitalWill = lazy(() => import('./pages/DigitalWill'));
const TrustedContacts = lazy(() => import('./pages/TrustedContacts'));
const AdminPanel = lazy(() => import('./pages/AdminPanel'));
const Settings = lazy(() => import('./pages/Settings'));
const Profile = lazy(() => import('./pages/Profile'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Layout Component to handle conditional rendering
const Layout = ({ children }) => {
  const location = useLocation();
  const hideNavRoutes = ['/login', '/register', '/', '/verify-email', '/verify-contact'];
  const showNav = !hideNavRoutes.includes(location.pathname);

  return (
    <>
      {showNav && <ProfileMenu />}
      <div className={showNav ? 'pb-20' : ''}>
        {children}
      </div>
      {showNav && <BottomNav />}
    </>
  );
};

function App() {
  return (
    <SettingsProvider>
      <Router>
        <Layout>
          <Suspense fallback={<div className="flex items-center justify-center h-screen text-cyan-400">Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/verify-email" element={<VerifyEmail />} />
              <Route path="/verify-contact" element={<VerifyContact />} />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/vault" element={
                <ProtectedRoute>
                  <Vault />
                </ProtectedRoute>
              } />
              <Route path="/will" element={
                <ProtectedRoute>
                  <DigitalWill />
                </ProtectedRoute>
              } />
              <Route path="/contacts" element={
                <ProtectedRoute>
                  <TrustedContacts />
                </ProtectedRoute>
              } />
              <Route path="/admin" element={
                <ProtectedRoute>
                  <AdminPanel />
                </ProtectedRoute>
              } />
              <Route path="/settings" element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      </Router>
    </SettingsProvider>
  );
}

export default App;
