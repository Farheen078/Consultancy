// src/components/Admin/AdminMessageMD.jsx - CORRECTED VERSION
import React, { useState, useEffect } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../firebase-config';
import './AdminMessageMD.css';
import { 
  FaUserCircle,
  FaUpload,
  FaImage,
  FaSave,
  FaTimes,
  FaEye,
  FaUndo,
  FaCheck,
  FaQuoteLeft,
  FaFileAlt,
  FaSignature,
  FaHome,
  FaHeading
} from 'react-icons/fa';

export default function AdminMessageMD() {
  // State management
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [messageId, setMessageId] = useState('');
  const [initialData, setInitialData] = useState(null);

  // Form data
  const [formData, setFormData] = useState({
    // Hero Section
    heroTitle: 'Message From Managing Director',
    breadcrumbText: 'Message From MD',
    
    // Image
    mdImage: '',
    mdImageAlt: 'Managing Director',
    
    // Content
    highlightQuote: `"Education is not just about choosing a country; it's about choosing a future."`,
    paragraphs: [
      'Studying abroad is one of the most transformative decisions a student can make. It opens doors to global exposure, world-class education, and opportunities that help shape a successful future.',
      'At SDC, our mission is to guide students with honesty, clarity, and dedication. Whether it\'s Australia, USA, UK, Canada, New Zealand, or South Korea, our team ensures each student receives personalized counseling based on their academic goals, profile, and future aspirations.',
      'We believe that dreams become reality when the right decisions are made at the right time. That is why SDC focuses on providing transparent advice, accurate documentation guidance, and full support throughout the entire study-abroad journey.',
      'Thank you for trusting SDC. We are honored and proud to be a part of your academic and professional journey toward global success.'
    ],
    
    // Signature
    signatureName: 'Managing Director, SDC',
    signaturePrefix: '—', // Could be "—", "Sincerely,", etc.
    
    // Meta
    active: true,
    lastUpdated: null
  });

  // Fetch existing MD message from Firestore
  const fetchMDMessage = async () => {
    setLoading(true);
    try {
      const docRef = doc(db, 'mdMessage', 'current'); // Using a fixed document ID
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        setFormData({
          heroTitle: data.heroTitle || 'Message From Managing Director',
          breadcrumbText: data.breadcrumbText || 'Message From MD',
          mdImage: data.mdImage || '',
          mdImageAlt: data.mdImageAlt || 'Managing Director',
          highlightQuote: data.highlightQuote || `"Education is not just about choosing a country; it's about choosing a future."`,
          paragraphs: data.paragraphs || [
            'Studying abroad is one of the most transformative decisions a student can make...',
            'At SDC, our mission is to guide students with honesty, clarity, and dedication...',
            'We believe that dreams become reality when the right decisions are made...',
            'Thank you for trusting SDC. We are honored and proud...'
          ],
          signatureName: data.signatureName || 'Managing Director, SDC',
          signaturePrefix: data.signaturePrefix || '—',
          active: data.active !== false,
          lastUpdated: data.lastUpdated || null
        });
        setMessageId(docSnap.id);
        setImagePreview(data.mdImage || '');
        setInitialData(data);
        console.log('✅ Loaded MD message from Firestore');
      } else {
        console.log('ℹ️ No existing MD message found, using default values');
      }
    } catch (error) {
      console.error('❌ Error fetching MD message:', error);
      alert('Failed to load MD message: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    fetchMDMessage();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle paragraph changes
  const handleParagraphChange = (index, value) => {
    const newParagraphs = [...formData.paragraphs];
    newParagraphs[index] = value;
    
    setFormData(prev => ({
      ...prev,
      paragraphs: newParagraphs
    }));
  };

  // Handle image selection
  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.match('image.*')) {
        alert('Please select an image file (JPG, PNG, etc.)');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }
      
      setImageFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Upload image to Firebase Storage
  const uploadImage = async () => {
    if (!imageFile) return formData.mdImage;
    
    try {
      // Create unique filename
      const fileName = `md-photo_${Date.now()}_${imageFile.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
      const storageRef = ref(storage, `md-message/${fileName}`);
      
      console.log('📤 Uploading MD image:', fileName);
      await uploadBytes(storageRef, imageFile);
      
      const downloadURL = await getDownloadURL(storageRef);
      console.log('✅ MD image uploaded. URL:', downloadURL);
      
      return downloadURL;
    } catch (error) {
      console.error('❌ Error uploading image:', error);
      throw error;
    }
  };

  // Reset form to initial values
  const resetForm = () => {
    if (initialData) {
      setFormData(initialData);
      setImagePreview(initialData.mdImage || '');
    } else {
      setFormData({
        heroTitle: 'Message From Managing Director',
        breadcrumbText: 'Message From MD',
        mdImage: '',
        mdImageAlt: 'Managing Director',
        highlightQuote: `"Education is not just about choosing a country; it's about choosing a future."`,
        paragraphs: [
          'Studying abroad is one of the most transformative decisions a student can make...',
          'At SDC, our mission is to guide students with honesty, clarity, and dedication...',
          'We believe that dreams become reality when the right decisions are made...',
          'Thank you for trusting SDC. We are honored and proud...'
        ],
        signatureName: 'Managing Director, SDC',
        signaturePrefix: '—',
        active: true,
        lastUpdated: null
      });
      setImagePreview('');
    }
    setImageFile(null);
  };

  // Validate form
  const validateForm = () => {
    if (!formData.heroTitle.trim()) {
      alert('Please enter hero title');
      return false;
    }

    if (!formData.highlightQuote.trim()) {
      alert('Please enter highlight quote');
      return false;
    }

    // Check all paragraphs
    for (let i = 0; i < formData.paragraphs.length; i++) {
      if (!formData.paragraphs[i].trim()) {
        alert(`Please enter paragraph ${i + 1}`);
        return false;
      }
    }

    if (!formData.signatureName.trim()) {
      alert('Please enter signature');
      return false;
    }

    if (!formData.mdImage && !imageFile) {
      alert('Please upload MD photo');
      return false;
    }

    return true;
  };

  // Save/Update MD message
  const handleSave = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setSaving(true);
    
    try {
      let imageUrl = formData.mdImage;
      
      // Upload new image if selected
      if (imageFile) {
        imageUrl = await uploadImage();
      }

      const mdData = {
        // Hero Section
        heroTitle: formData.heroTitle.trim(),
        breadcrumbText: formData.breadcrumbText.trim(),
        
        // Image
        mdImage: imageUrl,
        mdImageAlt: formData.mdImageAlt.trim() || 'Managing Director',
        
        // Content
        highlightQuote: formData.highlightQuote.trim(),
        paragraphs: formData.paragraphs.map(p => p.trim()),
        
        // Signature
        signatureName: formData.signatureName.trim(),
        signaturePrefix: formData.signaturePrefix.trim(),
        
        // Meta
        active: formData.active,
        lastUpdated: new Date()
      };

      // Create or update in Firestore
      const docRef = doc(db, 'mdMessage', 'current');
      
      await updateDoc(docRef, mdData);
      
      console.log('✅ MD message saved to Firestore');
      alert('✅ MD message saved successfully!');
      
      // Update initial data
      setInitialData(mdData);
      setMessageId('current');
      setImageFile(null);
      
    } catch (error) {
      console.error('❌ Error saving MD message:', error);
      alert('Failed to save MD message: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  // Preview how it will look - UPDATED TO FIX LINK ERROR
  const renderPreview = () => {
    const signature = formData.signaturePrefix 
      ? `${formData.signaturePrefix} ${formData.signatureName}`
      : formData.signatureName;

    return (
      <div className="sdc-md-preview">
        <h3><FaEye /> Preview - How it will appear on website:</h3>
        
        {/* Hero Section Preview */}
        <div className="sdc-md-preview-hero">
          <div className="md-hero-section">
            <h1>{formData.heroTitle || 'Message From Managing Director'}</h1>
            <div className="md-breadcrumb">
              {/* FIXED: Changed Link to div for preview only */}
              <div className="about-us-breadcrumb-link">
                <FaHome /> Home
              </div>
              <span>/</span>
              <p>{formData.breadcrumbText || 'Message From MD'}</p>
            </div>
          </div>
        </div>

        {/* Content Preview */}
        <div className="sdc-md-preview-content">
          <div className="md-wrapper">
            <div className="md-section">
              
              {/* Left Image */}
              <div className="md-photo">
                <img 
                  src={imagePreview || formData.mdImage || 'https://via.placeholder.com/500x750?text=MD+Photo'} 
                  alt={formData.mdImageAlt || 'Managing Director'} 
                />
              </div>
              
              {/* Right Text */}
              <div className="md-text">
                <div className="md-highlight">
                  {formData.highlightQuote || 'Quote will appear here...'}
                </div>

                {formData.paragraphs.map((para, index) => (
                  <p key={index}>
                    {para || `Paragraph ${index + 1} will appear here...`}
                  </p>
                ))}

                <h3 className="md-name">
                  {signature || '— Managing Director, SDC'}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="sdc-admin-md-loading">
        <div className="sdc-admin-spinner"></div>
        <p>Loading MD Message from Firestore...</p>
      </div>
    );
  }

  return (
    <div className="sdc-admin-md">
      {/* Header */}
      <div className="sdc-admin-md-header">
        <h1 className="sdc-admin-md-title">
          <FaUserCircle /> Manage MD Message
        </h1>
        <p className="sdc-admin-md-subtitle">
          Edit the "Message From Managing Director" page content.
        </p>
      </div>

      {/* Form Section */}
      <div className="sdc-admin-md-form-section">
        <form onSubmit={handleSave} className="sdc-admin-md-form">
          
          {/* SECTION 1: Hero Section */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaHeading /> Hero Section
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="heroTitle">
                  Page Title <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="heroTitle"
                  name="heroTitle"
                  value={formData.heroTitle}
                  onChange={handleInputChange}
                  placeholder="Message From Managing Director"
                  required
                  className="sdc-admin-input"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="breadcrumbText">
                  Breadcrumb Text
                </label>
                <input
                  type="text"
                  id="breadcrumbText"
                  name="breadcrumbText"
                  value={formData.breadcrumbText}
                  onChange={handleInputChange}
                  placeholder="Message From MD"
                  className="sdc-admin-input"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: MD Photo */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaImage /> Managing Director Photo
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="mdImageAlt">
                  Image Alt Text
                </label>
                <input
                  type="text"
                  id="mdImageAlt"
                  name="mdImageAlt"
                  value={formData.mdImageAlt}
                  onChange={handleInputChange}
                  placeholder="Managing Director of SDC"
                  className="sdc-admin-input"
                />
                <small>For accessibility and SEO</small>
              </div>
            </div>

            <div className="sdc-admin-form-group">
              <label htmlFor="image">
                MD Photo <span className="required">*</span>
                <small> - Recommended: Portrait orientation, professional photo</small>
              </label>
              
              <div className="sdc-admin-image-upload-container">
                {/* Image Preview */}
                {(imagePreview || formData.mdImage) && (
                  <div className="sdc-admin-image-preview-md">
                    <img 
                      src={imagePreview || formData.mdImage} 
                      alt="Preview" 
                    />
                    <button
                      type="button"
                      className="sdc-admin-remove-image"
                      onClick={() => {
                        setImagePreview('');
                        setImageFile(null);
                        setFormData({...formData, mdImage: ''});
                      }}
                      title="Remove image"
                    >
                      <FaTimes />
                    </button>
                  </div>
                )}

                {/* Upload Button */}
                <div className="sdc-admin-upload-area">
                  <input
                    type="file"
                    id="md-image-upload"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="sdc-admin-file-input"
                  />
                  <label htmlFor="md-image-upload" className="sdc-admin-upload-label">
                    <FaUpload className="sdc-admin-upload-icon" />
                    <span>
                      {imageFile ? 'Change Photo' : 'Upload MD Photo'}
                    </span>
                    <small>Click to select image file</small>
                  </label>
                  
                  {imageFile && (
                    <div className="sdc-admin-file-info">
                      <span className="sdc-admin-file-name">{imageFile.name}</span>
                      <span className="sdc-admin-file-size">
                        {(imageFile.size / 1024).toFixed(1)} KB
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: Content */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaFileAlt /> Message Content
            </h3>
            
            <div className="sdc-admin-form-group">
              <label htmlFor="highlightQuote">
                Highlight Quote <span className="required">*</span>
              </label>
              <textarea
                id="highlightQuote"
                name="highlightQuote"
                value={formData.highlightQuote}
                onChange={handleInputChange}
                placeholder="Enter the main quote that will appear in highlight box"
                required
                rows="3"
                className="sdc-admin-textarea"
                maxLength="300"
              />
              <small>{formData.highlightQuote.length}/300 characters</small>
            </div>

            {formData.paragraphs.map((paragraph, index) => (
              <div className="sdc-admin-form-group" key={index}>
                <label htmlFor={`paragraph-${index}`}>
                  Paragraph {index + 1} <span className="required">*</span>
                </label>
                <textarea
                  id={`paragraph-${index}`}
                  value={paragraph}
                  onChange={(e) => handleParagraphChange(index, e.target.value)}
                  placeholder={`Enter paragraph ${index + 1} text`}
                  required
                  rows="4"
                  className="sdc-admin-textarea"
                  maxLength="500"
                />
                <small>{paragraph.length}/500 characters</small>
              </div>
            ))}
          </div>

          {/* SECTION 4: Signature */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaSignature /> Signature
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="signaturePrefix">
                  Signature Prefix (Optional)
                </label>
                <input
                  type="text"
                  id="signaturePrefix"
                  name="signaturePrefix"
                  value={formData.signaturePrefix}
                  onChange={handleInputChange}
                  placeholder="— (Dash) or Sincerely, etc."
                  className="sdc-admin-input"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="signatureName">
                  Signature Name & Title <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="signatureName"
                  name="signatureName"
                  value={formData.signatureName}
                  onChange={handleInputChange}
                  placeholder="Managing Director, SDC"
                  required
                  className="sdc-admin-input"
                />
              </div>
            </div>
          </div>

          {/* SECTION 5: Settings */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              ⚙️ Settings
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label className="sdc-admin-checkbox-label">
                  <input
                    type="checkbox"
                    name="active"
                    checked={formData.active}
                    onChange={handleInputChange}
                    className="sdc-admin-checkbox"
                  />
                  <span className="sdc-admin-checkbox-text">Active (Show on website)</span>
                </label>
              </div>

              <div className="sdc-admin-form-group">
                <button
                  type="button"
                  className="sdc-admin-preview-btn"
                  onClick={() => setShowPreview(!showPreview)}
                >
                  <FaEye /> {showPreview ? 'Hide Preview' : 'Show Preview'}
                </button>
              </div>
            </div>
          </div>

          {/* Preview Section */}
          {showPreview && renderPreview()}

          {/* Form Actions */}
          <div className="sdc-admin-form-actions">
            <button 
              type="submit" 
              className="sdc-admin-btn-primary"
              disabled={saving}
            >
              {saving ? (
                <>
                  <div className="sdc-admin-spinner-small"></div>
                  Saving...
                </>
              ) : (
                <>Save Changes <FaSave /></>
              )}
            </button>
            
            <button 
              type="button" 
              className="sdc-admin-btn-secondary"
              onClick={resetForm}
              disabled={saving}
            >
              <FaUndo /> Reset to Original
            </button>
            
            <div className="sdc-admin-form-status">
              {messageId && (
                <p className="sdc-admin-status-message">
                  <FaCheck /> Connected to Firestore. Document ID: <code>{messageId}</code>
                </p>
              )}
              {formData.lastUpdated && (
                <p className="sdc-admin-last-updated">
                  Last updated: {formData.lastUpdated.toDate ? 
                    formData.lastUpdated.toDate().toLocaleString() : 
                    new Date(formData.lastUpdated).toLocaleString()}
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}