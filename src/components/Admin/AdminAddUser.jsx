// src/components/Admin/AdminAddUser.jsx - COMPLETE
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserPlus, FaArrowLeft, FaEnvelope, FaLock, FaSave } from 'react-icons/fa';
import { db, auth } from '../../firebase-config';
import { 
  collection, 
  addDoc, 
  doc, 
  getDoc, 
  updateDoc,
  setDoc,
  arrayUnion,
  Timestamp 
} from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import './AdminAddUser.css';

export default function AdminAddUser() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [createdUser, setCreatedUser] = useState(null);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (error) setError('');
    if (success) setSuccess('');
  };

  // ADD EMAIL TO ADMIN LIST IN FIRESTORE
  const addEmailToAdminList = async (email) => {
    try {
      const adminDocRef = doc(db, "admins", "admin_users");
      const adminDoc = await getDoc(adminDocRef);
      
      if (adminDoc.exists()) {
        // Update existing document
        await updateDoc(adminDocRef, {
          emails: arrayUnion(email),
          updatedAt: Timestamp.now()
        });
        console.log(`✅ Email "${email}" added to admin list`);
      } else {
        // Create new document
        await setDoc(adminDocRef, {
          emails: [email],
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        });
        console.log(`✅ Created admin document and added email "${email}"`);
      }
      return true;
    } catch (error) {
      console.error("❌ Error adding to admin list:", error);
      return false;
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.email || !formData.password) {
      setError('Both email and password are required');
      return;
    }
    
    if (formData.password.length < 6) {
      setError('Password should be at least 6 characters long');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');
    setCreatedUser(null);

    try {
      // STEP 1: Create user in Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      
      const user = userCredential.user;
      console.log('✅ User created in Firebase Auth:', user.uid, user.email);
      
      // STEP 2: Save user info to Firestore 'admin_users' collection
      await addDoc(collection(db, 'admin_users'), {
        email: formData.email,
        uid: user.uid,
        createdAt: Timestamp.now(),
        createdBy: localStorage.getItem('adminEmail') || 'admin@sdc.com',
        isAdmin: true
      });
      
      console.log('✅ User data saved to Firestore collection: admin_users');
      
      // STEP 3: ADD EMAIL TO ADMIN LIST
      const addedToAdminList = await addEmailToAdminList(formData.email);
      
      if (!addedToAdminList) {
        console.warn("⚠️ User created but could not add to admin list");
      }

      // Set success state - STAYS ON SAME PAGE
      setCreatedUser({
        email: formData.email,
        uid: user.uid,
        password: formData.password
      });
      
      setSuccess(`✅ Admin user "${formData.email}" created successfully!`);
      setFormData({ email: '', password: '' });
      
    } catch (err) {
      console.error('❌ Error creating user:', err.code, err.message);
      
      // Handle specific Firebase errors
      if (err.code === 'auth/email-already-in-use') {
        setError('❌ This email is already registered in Firebase Authentication.');
      } else if (err.code === 'auth/invalid-email') {
        setError('❌ Invalid email format. Please enter a valid email.');
      } else if (err.code === 'auth/weak-password') {
        setError('❌ Password is too weak. Use at least 6 characters.');
      } else {
        setError(`❌ Failed to create user: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  // Function to continue to dashboard
  const handleContinue = () => {
    navigate('/admin/dashboard');
  };

  // Function to add another user
  const handleAddAnother = () => {
    setCreatedUser(null);
    setFormData({ email: '', password: '' });
    setSuccess('');
    setError('');
  };

  // Function to copy password
  const copyPassword = () => {
    navigator.clipboard.writeText(createdUser.password);
    alert('Password copied to clipboard!');
  };

  return (
    <div className="sdc-admin-add-user-container">
      <div className="sdc-admin-add-user-header">
        <button 
          className="sdc-admin-back-btn"
          onClick={() => navigate('/admin/dashboard')}
        >
          <FaArrowLeft /> Back to Dashboard
        </button>
        <h1 className="sdc-admin-add-user-title">
          <FaUserPlus /> Add New Admin User
        </h1>
        <p className="sdc-admin-add-user-subtitle">
          Create new administrator users with full access
        </p>
      </div>

      {!createdUser ? (
        // FORM SECTION
        <div className="sdc-admin-add-user-card">
          <form onSubmit={handleSubmit} className="sdc-admin-add-user-form">
            {/* Email Field */}
            <div className="sdc-admin-form-group">
              <label htmlFor="email" className="sdc-admin-form-label">
                <FaEnvelope /> Email Address <span className="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter admin email (e.g., admin2@sdc.com)"
                className="sdc-admin-form-input"
                required
                disabled={loading}
              />
              <small className="sdc-admin-form-help">
                User will receive this email for login
              </small>
            </div>

            {/* Password Field */}
            <div className="sdc-admin-form-group">
              <label htmlFor="password" className="sdc-admin-form-label">
                <FaLock /> Password <span className="required">*</span>
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter password (min. 6 characters)"
                className="sdc-admin-form-input"
                required
                minLength="6"
                disabled={loading}
              />
              <small className="sdc-admin-form-help">
                Password will be securely stored in Firebase Authentication
              </small>
            </div>

            {/* Error Message */}
            {error && (
              <div className="sdc-admin-error-message">
                <span>⚠️</span> {error}
              </div>
            )}

            {/* Submit Button */}
            <div className="sdc-admin-form-actions">
              <button
                type="submit"
                className="sdc-admin-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="sdc-admin-spinner"></span>
                    Creating User...
                  </>
                ) : (
                  <>
                    <FaSave /> Create Admin User
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Information Box */}
          <div className="sdc-admin-info-box">
            <h3>📋 How admin access works:</h3>
            <p>
              1. <strong>User created</strong> in Firebase Authentication<br/>
              2. <strong>Email added</strong> to admin list in Firestore<br/>
              3. <strong>User can login</strong> using email & password
            </p>
            
            <p className="sdc-admin-security-note">
              ✅ <strong>Important:</strong> User must be added to the admin emails list in Firestore to access admin panel.
            </p>
          </div>
        </div>
      ) : (
        // SUCCESS MESSAGE SECTION - STAYS ON SAME PAGE
        <div className="sdc-admin-success-card">
          <div className="sdc-admin-success-icon">
            ✅
          </div>
          
          <h2 className="sdc-admin-success-title">
            Admin User Created Successfully!
          </h2>
          
          <div className="sdc-admin-user-details">
            <h3>📋 User Details:</h3>
            <div className="sdc-admin-detail-row">
              <strong>Email:</strong> {createdUser.email}
            </div>
            <div className="sdc-admin-detail-row">
              <strong>User UID:</strong> {createdUser.uid}
            </div>
            <div className="sdc-admin-detail-row password-row">
              <strong>Password:</strong> 
              <span className="sdc-admin-password-display">{createdUser.password}</span>
              <button 
                className="sdc-admin-copy-btn"
                onClick={copyPassword}
                title="Copy password"
              >
                📋 Copy
              </button>
            </div>
            <p className="sdc-admin-share-note">
              Share these credentials with the user securely.
            </p>
          </div>
          
          <div className="sdc-admin-next-steps">
            <h3>✅ What happens next:</h3>
            <ul>
              <li>✅ User account created in Firebase Authentication</li>
              <li>✅ Email added to admin access list</li>
              <li>✅ User can now login at admin login page</li>
              <li>✅ User has full access to admin panel</li>
            </ul>
          </div>
          
          <div className="sdc-admin-success-actions">
            <button
              className="sdc-admin-another-btn"
              onClick={handleAddAnother}
            >
              <FaUserPlus /> Add Another User
            </button>
            
            <button
              className="sdc-admin-continue-btn"
              onClick={handleContinue}
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}