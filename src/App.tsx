import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Steel from './pages/Steel';
const Construction = lazy(() => import('./pages/Construction'));
import Export from './pages/Export';
import RealEstate from './pages/RealEstate';
import Construction from './pages/Construction';
import RealEstateListings from './pages/RealEstateListings';
import RealEstateListingDetail from './pages/RealEstateListingDetail';
import News from './pages/News';
import Projects from './pages/Projects';
import Investment from './pages/Investment';
import Contact from './pages/Contact';
import Offices from './pages/Offices';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminListings from './pages/admin/AdminListings';
import AdminListingForm from './pages/admin/AdminListingForm';
import AdminSteelPrices from './pages/admin/AdminSteelPrices';
import AdminPropertyPrices from './pages/admin/AdminPropertyPrices';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/steel" element={<Steel />} />
          <Route
            path="/construction"
            element={
              <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-20 text-center text-muted">در حال بارگذاری دپارتمان ساختمان...</div>}>
                <Construction />
              </Suspense>
            }
          />
          <Route path="/export" element={<Export />} />
          <Route path="/realestate" element={<RealEstate />} />
          <Route path="/construction" element={<Construction />} />
          <Route path="/realestate/listings" element={<RealEstateListings />} />
          <Route path="/realestate/listings/:id" element={<RealEstateListingDetail />} />
          <Route path="/news" element={<News />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/investment" element={<Investment />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/offices" element={<Offices />} />
          <Route path="/departments" element={<Home />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/listings" element={<AdminListings />} />
          <Route path="/admin/listings/new" element={<AdminListingForm />} />
          <Route path="/admin/listings/:id" element={<AdminListingForm />} />
          <Route path="/admin/prices/steel" element={<AdminSteelPrices />} />
          <Route path="/admin/prices/realestate" element={<AdminPropertyPrices />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
