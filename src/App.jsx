import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Pages/Home/Home';
import AboutPage from './Pages/Company/AboutUs';
import ServicesPage from './Pages/Services';
import CareerPage from './Pages/Company/Careers';
import Footer from './Components/Footer';
import ContactPage from './Pages/Company/ContactUs';




function App() {
  return (
   <Router>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/company/aboutus" element={<AboutPage />} />
      <Route path="/company/careers" element={<CareerPage />} />
      <Route path="/company/contactus" element={<ContactPage />} />
    </Routes>
    <Footer />
   </Router>
  );
}

export default App;