import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Pages/Home/Home';
import AboutPage from './Pages/Company/AboutUs';
import ServicesPage from './Pages/Services';
import CareerPage from './Pages/Company/Careers';
import Footer from './Components/Footer';
import ContactPage from './Pages/Company/ContactUs';
import TermsAndConditions from './Components/TermsAndConditions';
import PrivacyPolicy from './Components/PrivacyPolicy';
import ScrollToTop from './Components/ScrollToTop';
import Blogpage from './Pages/Blog';
import SoftwareDevelopment from './Pages/Services/Software';
import WebsiteDevelopment from './Pages/Services/Website';
import MobileAppDevelopment from './Pages/Services/Mobileapp';
import DigitalMarketing from './Pages/Services/Digitalmarketing';
import BPOServices from './Pages/Services/BPO';
import Portfolio from './Pages/Company/Portfolio';



function App() {
  return (
   <Router>
    <ScrollToTop />
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/company/aboutus" element={<AboutPage />} />
      <Route path="/company/careers" element={<CareerPage />} />
      <Route path="/company/contactus" element={<ContactPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/services/software-development" element={<SoftwareDevelopment />} />
      <Route path="/services/web-development" element={<WebsiteDevelopment />} />
      <Route path="/services/mobile-app-development" element={<MobileAppDevelopment />} />
      <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
      <Route path="/services/bpo-services" element={<BPOServices />} />
      <Route path="/terms-conditions" element={<TermsAndConditions />} />
      <Route path="/company/portfolio" element={<Portfolio />} />
      <Route path="/blog" element={<Blogpage />} />
    </Routes>
    <Footer />
   </Router>
  );
}

export default App;