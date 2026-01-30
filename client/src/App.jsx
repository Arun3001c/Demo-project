import { Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import LoadingSpinner from './components/common/LoadingSpinner';
import ProtectedRoute from './components/common/ProtectedRoute';

// Public Pages - Lazy loaded for better performance
const HomePage = lazy(() => import('./pages/public/HomePage'));

// Admin Pages - Lazy loaded
const AdminLogin = lazy(() => import('./pages/admin/Login'));
const AdminRegister = lazy(() => import('./pages/admin/Register'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminProjects = lazy(() => import('./pages/admin/Projects'));
const AdminClients = lazy(() => import('./pages/admin/Clients'));
const AdminContacts = lazy(() => import('./pages/admin/Contacts'));
const AdminNewsletter = lazy(() => import('./pages/admin/Newsletter'));

// Layout Components
const AdminLayout = lazy(() => import('./components/layout/AdminLayout'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner fullScreen />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />

        {/* Admin Auth Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />

        {/* Protected Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="clients" element={<AdminClients />} />
          <Route path="contacts" element={<AdminContacts />} />
          <Route path="newsletter" element={<AdminNewsletter />} />
        </Route>

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

// Simple 404 Component
function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary">404</h1>
        <p className="text-2xl font-semibold text-secondary mt-4">Page Not Found</p>
        <p className="text-gray-500 mt-2">The page you're looking for doesn't exist.</p>
        <a href="/" className="btn-primary mt-6 inline-block">
          Go Home
        </a>
      </div>
    </div>
  );
}

export default App;
