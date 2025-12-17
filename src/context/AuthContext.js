// src/context/AuthContext.js - FIREBASE FIRESTORE ONLY
import React, { createContext, useState, useContext, useEffect } from 'react';
import { auth, db } from '../firebase-config';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  signOut,
  sendPasswordResetEmail 
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

// Context create karo
const AuthContext = createContext();

// Custom Hook
const useAuth = () => {
  return useContext(AuthContext);
};

// ✅ Check if email is admin - ONLY from Firestore
const checkAdminInFirestore = async (email) => {
  try {
    // Step 1: Get admin document from Firestore
    const adminDocRef = doc(db, "admins", "admin_users");
    const adminDoc = await getDoc(adminDocRef);
    
    // Step 2: If document doesn't exist, NO ONE can login
    if (!adminDoc.exists()) {
      console.error("❌ Admin document not found in Firestore!");
      console.log("⚠️ Please create 'admins' collection with 'admin_users' document");
      console.log("⚠️ Add 'emails' array field with admin emails");
      return false;
    }
    
    // Step 3: Get admin emails array
    const adminData = adminDoc.data();
    const adminEmails = adminData.emails;
    
    // Step 4: Check if emails array exists and contains the email
    if (!adminEmails || !Array.isArray(adminEmails)) {
      console.error("❌ 'emails' field not found or not an array in Firestore!");
      return false;
    }
    
    // Step 5: Check if email exists in array
    const isAdmin = adminEmails.includes(email);
    
    if (isAdmin) {
      console.log(`✅ ${email} is authorized admin`);
    } else {
      console.log(`❌ ${email} is NOT in admin list`);
      console.log(`📋 Current admin emails: ${adminEmails.join(', ')}`);
    }
    
    return isAdmin;
    
  } catch (error) {
    console.error("❌ Firestore error:", error.message);
    console.log("⚠️ Firestore connection failed. Check your Firestore setup.");
    return false;
  }
};

// Provider Component
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [firestoreStatus, setFirestoreStatus] = useState('checking'); // checking, ready, error

  useEffect(() => {
    let isMounted = true;
    
    // First check Firestore connection
    const checkFirestoreConnection = async () => {
      try {
        const adminDocRef = doc(db, "admins", "admin_users");
        await getDoc(adminDocRef);
        if (isMounted) {
          setFirestoreStatus('ready');
          console.log("✅ Firestore connection successful");
        }
      } catch (error) {
        if (isMounted) {
          setFirestoreStatus('error');
          console.error("❌ Firestore connection failed:", error.message);
        }
      }
    };
    
    checkFirestoreConnection();
    
    // Check karo user login hai ya nahi
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!isMounted) return;
      
      if (user) {
        // Check if user is admin from Firestore ONLY
        const adminStatus = await checkAdminInFirestore(user.email);
        
        if (isMounted) {
          setIsAdmin(adminStatus);
          
          // Set user with admin status
          setCurrentUser({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            isAdmin: adminStatus
          });
          
          // Save admin status to localStorage only if admin
          if (adminStatus) {
            localStorage.setItem('adminLoggedIn', 'true');
            localStorage.setItem('adminEmail', user.email);
            console.log("✅ Admin status saved to localStorage");
          } else {
            localStorage.removeItem('adminLoggedIn');
            localStorage.removeItem('adminEmail');
            console.log("❌ Non-admin user detected, removing localStorage");
          }
        }
      } else {
        if (isMounted) {
          setCurrentUser(null);
          setIsAdmin(false);
          localStorage.removeItem('adminLoggedIn');
          localStorage.removeItem('adminEmail');
          console.log("✅ User logged out, localStorage cleared");
        }
      }
      
      if (isMounted) {
        setLoading(false);
      }
    });
    
    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  // ✅ LOGIN FUNCTION - Only Firestore emails allowed
  const login = async (email, password) => {
    console.log("🔐 Attempting login for:", email);
    
    try {
      // Step 1: Firebase authentication
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log("✅ Firebase authentication successful");
      
      // Step 2: Check if user is admin in Firestore
      console.log("🔍 Checking admin status in Firestore...");
      const adminStatus = await checkAdminInFirestore(user.email);
      
      if (!adminStatus) {
        console.log("⛔ User is not in admin list. Logging out...");
        
        // If not admin, sign them out immediately
        await signOut(auth);
        
        // Clear any stored data
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminEmail');
        
        return { 
          success: false, 
          error: 'Access denied. This email is not authorized for admin access.' 
        };
      }
      
      console.log("✅ Admin status confirmed");
      
      // Step 3: Set admin status
      setIsAdmin(true);
      setCurrentUser({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        isAdmin: true
      });
      
      // Step 4: Save to localStorage
      localStorage.setItem('adminLoggedIn', 'true');
      localStorage.setItem('adminEmail', user.email);
      
      console.log('✅ Admin login successful! Redirecting...');
      
      return { 
        success: true, 
        user: {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          isAdmin: true
        }
      };
      
    } catch (error) {
      console.error("❌ Login error:", error.code, error.message);
      
      let errorMessage = 'Login failed. ';
      
      switch(error.code) {
        case 'auth/user-not-found':
          errorMessage += 'No Firebase account found with this email.';
          break;
        case 'auth/wrong-password':
          errorMessage += 'Incorrect password.';
          break;
        case 'auth/invalid-email':
          errorMessage += 'Invalid email address.';
          break;
        case 'auth/too-many-requests':
          errorMessage += 'Too many failed attempts. Please try again later.';
          break;
        case 'auth/user-disabled':
          errorMessage += 'This account has been disabled.';
          break;
        case 'auth/network-request-failed':
          errorMessage += 'Network error. Please check your internet connection.';
          break;
        default:
          errorMessage += 'Please check your credentials and try again.';
      }
      
      return { 
        success: false, 
        error: errorMessage 
      };
    }
  };

  // Reset password function
  const resetPassword = async (email) => {
    try {
      // First check if email is in admin list
      const isAdminEmail = await checkAdminInFirestore(email);
      
      if (!isAdminEmail) {
        return { 
          success: false, 
          error: 'This email is not authorized for admin access.' 
        };
      }
      
      await sendPasswordResetEmail(auth, email);
      return { success: true, message: 'Password reset email sent to admin email!' };
      
    } catch (error) {
      let errorMessage = 'Failed to send reset email. ';
      
      switch(error.code) {
        case 'auth/user-not-found':
          errorMessage += 'No Firebase account found with this email.';
          break;
        case 'auth/invalid-email':
          errorMessage += 'Invalid email address.';
          break;
        default:
          errorMessage += 'Please try again.';
      }
      
      return { 
        success: false, 
        error: errorMessage 
      };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await signOut(auth);
      setCurrentUser(null);
      setIsAdmin(false);
      localStorage.removeItem('adminLoggedIn');
      localStorage.removeItem('adminEmail');
      return { success: true, message: 'Logged out successfully' };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: 'Logout failed.' };
    }
  };

  // Function to check Firestore status
  const checkFirestoreStatus = async () => {
    try {
      const adminDocRef = doc(db, "admins", "admin_users");
      const adminDoc = await getDoc(adminDocRef);
      
      if (adminDoc.exists()) {
        const adminData = adminDoc.data();
        return {
          success: true,
          exists: true,
          emails: adminData.emails || [],
          message: 'Firestore is properly configured'
        };
      } else {
        return {
          success: false,
          exists: false,
          emails: [],
          message: 'Admin document not found in Firestore'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Firestore connection error'
      };
    }
  };

  const value = {
    currentUser,
    isAdmin,
    login,
    logout,
    resetPassword,
    checkFirestoreStatus,
    firestoreStatus,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export { useAuth };