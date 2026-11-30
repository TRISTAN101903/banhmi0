import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext.js';
import { AuthProvider } from './context/AuthContext.js';
import { CartProvider } from './context/CartContext.js';
import { StoreSettingsProvider } from './context/StoreSettingsContext.js';

// Layout & Common Components
import { Navbar } from './components/layout/Navbar.js';
import { Footer } from './components/layout/Footer.js';
import { CartDrawer } from './components/customer/CartDrawer.js';
import { IntroSplash } from './components/customer/IntroSplash.js';

// Pages
import { HomePage } from './pages/HomePage.js';
import { MenuPage } from './pages/MenuPage.js';
const ProductDetailPage = React.lazy(() => import('./pages/ProductDetailPage.js').then((m) => ({ default: m.ProductDetailPage })));
const CheckoutPage = React.lazy(() => import('./pages/CheckoutPage.js').then((m) => ({ default: m.CheckoutPage })));
const OrderTrackingPage = React.lazy(() => import('./pages/OrderTrackingPage.js').then((m) => ({ default: m.OrderTrackingPage })));
const LoginPage = React.lazy(() => import('./pages/LoginPage.js').then((m) => ({ default: m.LoginPage })));
const RegisterPage = React.lazy(() => import('./pages/RegisterPage.js').then((m) => ({ default: m.RegisterPage })));
const ProfilePage = React.lazy(() => import('./pages/ProfilePage.js').then((m) => ({ default: m.ProfilePage })));
const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard.js').then((m) => ({ default: m.AdminDashboard })));
const ShipperPortal = React.lazy(() => import('./pages/shipper/ShipperPortal.js').then((m) => ({ default: m.ShipperPortal })));

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(() => {
    // Show intro on first session visit
    return sessionStorage.getItem('bm0_intro_viewed') !== 'true';
  });

  const handleCompleteIntro = () => {
    sessionStorage.setItem('bm0_intro_viewed', 'true');
    setShowIntro(false);
  };

  return (
    <StoreSettingsProvider>
    <ToastProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            {showIntro && <IntroSplash onComplete={handleCompleteIntro} />}

            <div className="min-h-screen flex flex-col bg-brand-cream text-brand-brown">
              <Navbar />
              <CartDrawer />

              <main className="flex-1">
                <React.Suspense fallback={<div className="py-24 text-center text-xs text-brand-brown/50">Đang tải...</div>}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/menu" element={<MenuPage />} />
                  <Route path="/product/:id" element={<ProductDetailPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/tracking" element={<OrderTrackingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/shipper" element={<ShipperPortal />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
                </React.Suspense>
              </main>

              <Footer />
            </div>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </ToastProvider>
    </StoreSettingsProvider>
  );
};
