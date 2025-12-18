// In src/App.js - COMPLETE UPDATED ProtectedRoute Section
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/AuthContext';
import './App.css';
import AdminTestimonials from './components/Admin/AdminTestimonials';
import AdminCountries from './components/Admin/AdminCountries';
import AdminBlogs from './components/Admin/AdminBlogs';
import AdminPartners from './components/Admin/AdminPartners';
import AdminServices from './components/Admin/AdminServices';
import AdminContact from './components/Admin/AdminContact';
import AdminMessageMD from './components/Admin/AdminMessageMD';
import Dashboard from './components/Admin/Dashboard';
import AdminAddUser from './components/Admin/AdminAddUser';


// Public Components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage';
import StudyGermany from './components/StudyGermany/StudyGermany';
import StudyAustralia from './components/StudyAustralia/StudyAustralia';
import StudyUSA from './components/StudyUSA/StudyUSA';
import StudyUK from './components/StudyUK/StudyUK';
import StudyJapan from './components/StudyJapan/StudyJapan';
import StudyCanada from './components/StudyCanada/StudyCanada';
import CareerCounseling from './components/Services/CareerCounseling/CareerCounseling';
import Documentation from './components/Services/Documentation/Documentation';
import TestPreparation from './components/TestPreparation/TestPreparation';
import Blogs from './components/Blogs/Blogs';
import AboutUs from './components/AboutUs/AboutUs';
import MessageFromMD from './components/MessageFromMD/MessageFromMD';
import BlogArticle from './components/BlogArticle/BlogArticle';
import BlogArticle2 from './components/BlogArticle/BlogArticle2';
import BlogArticle3 from './components/BlogArticle/BlogArticle3';
import BlogArticle4 from './components/BlogArticle/BlogArticle4';
import BlogArticle5 from './components/BlogArticle/BlogArticle5';
import ContactUs from './components/ContactUs/ContactUs';

// Admin Components
import AdminLoginModal from './components/Admin/AdminLoginModal';
import AdminDashboard from './components/Admin/AdminDashboard';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAdmin, loading } = useAuth();
  
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '1.2rem',
        color: '#1a0c31'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #1a0c31',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          Loading Admin Panel...
        </div>
      </div>
    );
  }
  
  if (!isAdmin) {
    return <Navigate to="/" />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
           
            <Route path="/admin/login" element={<AdminLoginModal />} />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            >
             <Route path="dashboard" element={<Dashboard />} />
             <Route path="countries" element={<AdminCountries />} />
              <Route path="blogs" element={<AdminBlogs />} />
              <Route path="services" element={<AdminServices />} />
              <Route path="partnerships" element={<AdminPartners />} />
             <Route path="testimonials" element={<AdminTestimonials />} />
              <Route path="contact" element={<AdminContact />} />
              <Route path="md" element={<AdminMessageMD />} />
              <Route path="add-user" element={<AdminAddUser />} />
              <Route index element={<Navigate to="dashboard" />} />
            </Route>
            
         
            <Route path="/*" element={
              <>
                <Navbar />
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/study/germany" element={<StudyGermany />} />
                  <Route path="/study/australia" element={<StudyAustralia />} />
                  <Route path="/study/usa" element={<StudyUSA />} />
                  <Route path="/study/uk" element={<StudyUK />} />
                  <Route path="/study/japan" element={<StudyJapan />} />
                  <Route path="/study/canada" element={<StudyCanada />} />
                  <Route path="/services/career" element={<CareerCounseling />} />
                  <Route path="/services/documentation" element={<Documentation />} />
                  <Route path="/TestPreparation" element={<TestPreparation />} />
                  <Route path="/blogs" element={<Blogs />} />
                  <Route path="/about" element={<AboutUs />} />
                  <Route path="/md" element={<MessageFromMD />} />
                  <Route path="/blog/1" element={<BlogArticle />} />
                  <Route path="/blog/2" element={<BlogArticle2 />} />
                  <Route path="/blog/3" element={<BlogArticle3 />} />
                  <Route path="/blog/4" element={<BlogArticle4 />} />
                  <Route path="/blog/5" element={<BlogArticle5 />} />
                  <Route path="/contact" element={<ContactUs />} />
                
                  <Route path="*" element={
                    <div style={{
                      textAlign: 'center',
                      padding: '100px 20px',
                      minHeight: '60vh'
                    }}>
                      <h1 style={{ fontSize: '48px', color: '#1a0c31', marginBottom: '20px' }}>404</h1>
                      <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px' }}>
                        Page not found
                      </p>
                      <a href="/" style={{
                        display: 'inline-block',
                        padding: '12px 30px',
                        backgroundColor: '#1a0c31',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '8px',
                        fontWeight: '500'
                      }}>
                        Go to Homepage
                      </a>
                    </div>
                  } />
                </Routes>
                <Footer />
              </>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;