// src/utils/submitContactForm.js
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../firebase-config';

export const submitContactForm = async (formData, source = 'contact-page', sourceDetails = '') => {
  try {
    const contactData = {
      // Basic Information
      name: formData.name || '',
      email: formData.email || '',
      phone: formData.phone || '',
      
      // Source Information
      source: source,
      sourceDetails: sourceDetails || `Form submission from ${source}`,
      
      // Message Details
      message: formData.message || '',
      interest: formData.interest || '',
      programType: formData.programType || '',
      intakeYear: formData.intakeYear || '',
      
      // Status & Management
      status: 'new',
      priority: 'medium',
      replies: [],
      adminNotes: '',
      
      // System Fields
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      readAt: null,
      repliedAt: null
    };
    
    const docRef = await addDoc(collection(db, 'contacts'), contactData);
    console.log('✅ Contact form submitted with ID:', docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('❌ Error submitting contact form:', error);
    return { success: false, error: error.message };
  }
};