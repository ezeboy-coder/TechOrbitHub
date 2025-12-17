import { Routes, Route, Outlet } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'

// Pages
import { Home } from '@/pages/Home'
import { About } from '@/pages/About'
import { Services } from '@/pages/Services'
import { Solutions } from '@/pages/Solutions'
import { Industries } from '@/pages/Industries'
import { Marketplace } from '@/pages/Marketplace'
import { MarketplaceDetail } from '@/pages/MarketplaceDetail'
import { Partners } from '@/pages/Partners'
import { Pricing } from '@/pages/Pricing'
import { Blog } from '@/pages/Blog'
import { BlogPost } from '@/pages/BlogPost'
import { CaseStudies } from '@/pages/CaseStudies'
import { Careers } from '@/pages/Careers'
import { Contact } from '@/pages/Contact'
import { FAQ } from '@/pages/FAQ'
import { Login } from '@/pages/Login'
import { Register } from '@/pages/Register'
import { Dashboard } from '@/pages/Dashboard'
import { NotFound } from '@/pages/NotFound'

const LayoutWrapper = () => (
  <MainLayout>
    <Outlet />
  </MainLayout>
)

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public routes with MainLayout */}
      <Route element={<LayoutWrapper />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/marketplace/:id" element={<MarketplaceDetail />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Auth routes (no layout) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* 404 */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

