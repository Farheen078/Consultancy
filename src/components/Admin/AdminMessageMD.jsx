// src/components/Admin/AdminMessageMD.jsx - WITH URL SYSTEM & FIXED IMAGE
import React, { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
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
  FaHeading,
  FaExclamationTriangle,
  FaLink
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
  const [imageSource, setImageSource] = useState('url'); // 'url' or 'upload'
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form data
  const [formData, setFormData] = useState({
    // Hero Section
    heroTitle: 'Message From Managing Director',
    breadcrumbText: 'Message From MD',
    
    // Image (URL or Upload)
    imageUrl: '', // For URL input
    mdImage: '', // Final image URL (from URL or upload)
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
    signaturePrefix: '—',
    
    // Meta
    active: true,
    lastUpdated: null
  });

  // Fetch existing MD message from Firestore
  const fetchMDMessage = async () => {
    setLoading(true);
    setError('');
    try {
      const docRef = doc(db, 'mdMessage', 'current');
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        console.log('📥 Fetched MD message:', data);
        
        setFormData({
          heroTitle: data.heroTitle || 'Message From Managing Director',
          breadcrumbText: data.breadcrumbText || 'Message From MD',
          imageUrl: '', // Reset URL input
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
        
        // Set image source based on existing image
        if (data.mdImage && data.mdImage.startsWith('http')) {
          setImageSource('url');
        }
        
        console.log('✅ MD message loaded successfully');
      } else {
        console.log('ℹ️ No existing MD message, using defaults');
      }
    } catch (error) {
      console.error('❌ Error fetching MD message:', error);
      setError('Failed to load MD message: ' + error.message);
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
    
    // If image URL is changed, update preview
    if (name === 'imageUrl' && value.trim()) {
      setImagePreview(value.trim());
    }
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

  // Handle image selection for upload
  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.match('image.*')) {
        setError('Please select an image file (JPG, PNG, etc.)');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }
      
      setImageFile(file);
      setError(''); // Clear any previous errors
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Upload image to Firebase Storage
  const uploadImage = async (file) => {
    try {
      console.log('📤 Starting image upload...');
      
      // Create unique filename
      const fileName = `md-photo_${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
      const storageRef = ref(storage, `md-message/${fileName}`);
      
      console.log('📁 Uploading file:', fileName);
      
      // Upload to storage
      await uploadBytes(storageRef, file);
      console.log('✅ File uploaded to storage');
      
      // Get download URL
      const downloadURL = await getDownloadURL(storageRef);
      console.log('🔗 Got download URL:', downloadURL);
      
      return downloadURL;
    } catch (error) {
      console.error('❌ Image upload failed:', error);
      throw new Error('Image upload failed: ' + error.message);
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
        imageUrl: '',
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
    setImageSource('url');
    setError('');
    setSuccess('');
  };

  // Get final image URL based on selected source
  const getFinalImageUrl = () => {
    if (imageSource === 'upload' && imageFile) {
      return null; // Will be uploaded
    } else if (imageSource === 'url' && formData.imageUrl.trim()) {
      return formData.imageUrl.trim();
    } else if (formData.mdImage) {
      return formData.mdImage; // Existing image
    }
    return '';
  };

  // Validate form
  const validateForm = () => {
    if (!formData.heroTitle.trim()) {
      setError('Please enter hero title');
      return false;
    }

    if (!formData.highlightQuote.trim()) {
      setError('Please enter highlight quote');
      return false;
    }

    // Check all paragraphs
    for (let i = 0; i < formData.paragraphs.length; i++) {
      if (!formData.paragraphs[i].trim()) {
        setError(`Please enter paragraph ${i + 1}`);
        return false;
      }
    }

    if (!formData.signatureName.trim()) {
      setError('Please enter signature');
      return false;
    }

    // Check if we have at least one image source
    const finalImageUrl = getFinalImageUrl();
    if (!finalImageUrl && !formData.mdImage) {
      setError('Please provide MD photo (upload or URL)');
      return false;
    }

    setError('');
    return true;
  };

  // Save/Update MD message
  const handleSave = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setSaving(true);
    setError('');
    setSuccess('');
    
    try {
      let finalImageUrl = '';
      
      if (imageSource === 'upload' && imageFile) {
        console.log('🖼️ Uploading new image...');
        finalImageUrl = await uploadImage(imageFile);
        console.log('✅ Image uploaded, URL:', finalImageUrl);
      } else if (imageSource === 'url' && formData.imageUrl.trim()) {
        console.log('🔗 Using image URL:', formData.imageUrl);
        finalImageUrl = formData.imageUrl.trim();
      } else if (formData.mdImage) {
        console.log('ℹ️ Using existing image:', formData.mdImage);
        finalImageUrl = formData.mdImage;
      }

      const mdData = {
        // Hero Section
        heroTitle: formData.heroTitle.trim(),
        breadcrumbText: formData.breadcrumbText.trim(),
        
        // Image
        mdImage: finalImageUrl,
        mdImageAlt: formData.mdImageAlt.trim() || 'Managing Director',
        
        // Content
        highlightQuote: formData.highlightQuote.trim(),
        paragraphs: formData.paragraphs.map(p => p.trim()),
        
        // Signature
        signatureName: formData.signatureName.trim(),
        signaturePrefix: formData.signaturePrefix.trim(),
        
        // Meta
        active: formData.active,
        lastUpdated: new Date(),
        createdAt: formData.lastUpdated ? formData.lastUpdated : new Date()
      };

      console.log('💾 Saving data to Firestore:', mdData);

      // Use setDoc with merge: true
      const docRef = doc(db, 'mdMessage', 'current');
      await setDoc(docRef, mdData, { merge: true });
      
      console.log('✅ MD message saved to Firestore');
      
      // Update state
      setInitialData(mdData);
      setMessageId('current');
      setFormData(prev => ({ 
        ...prev, 
        mdImage: finalImageUrl,
        imageUrl: '' // Clear URL input
      }));
      setImagePreview(finalImageUrl);
      setImageFile(null);
      setSuccess('✅ MD message saved successfully!');
      
      // Auto-clear success message after 5 seconds
      setTimeout(() => setSuccess(''), 5000);
      
    } catch (error) {
      console.error('❌ Error saving MD message:', error);
      setError('Failed to save: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  // Add new paragraph
  const addParagraph = () => {
    setFormData(prev => ({
      ...prev,
      paragraphs: [...prev.paragraphs, '']
    }));
  };

  // Remove paragraph
  const removeParagraph = (index) => {
    if (formData.paragraphs.length <= 1) {
      setError('At least one paragraph is required');
      return;
    }
    
    const newParagraphs = [...formData.paragraphs];
    newParagraphs.splice(index, 1);
    
    setFormData(prev => ({
      ...prev,
      paragraphs: newParagraphs
    }));
  };

  // Get preview image
  const getPreviewImage = () => {
    if (imageSource === 'upload' && imagePreview) {
      return imagePreview;
    } else if (imageSource === 'url' && formData.imageUrl) {
      return formData.imageUrl;
    } else if (formData.mdImage) {
      return formData.mdImage;
    }
    return '';
  };

  // Preview how it will look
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
              
              {/* Left Image - FIXED HEIGHT LIKE ORIGINAL */}
              <div className="md-photo">
                <img 
                  src={getPreviewImage() || 'https://via.placeholder.com/500x750?text=MD+Photo+Here'} 
                  alt={formData.mdImageAlt || 'Managing Director'} 
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/500x750?text=Image+Not+Found';
                  }}
                  style={{
                    width: '500px',
                    height: '750px',
                    objectFit: 'cover'
                  }}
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

      {/* Status Messages */}
      {error && (
        <div className="sdc-admin-error-message">
          <FaExclamationTriangle /> {error}
        </div>
      )}

      {success && (
        <div className="sdc-admin-success-message">
          <FaCheck /> {success}
        </div>
      )}

      {/* Info Box */}
      <div className="sdc-admin-info-box">
        <h4>📝 Note:</h4>
        <p>
          • Recommended image size: 500x750px (portrait)<br/>
          • You can use image URL or upload from computer<br/>
          • Changes are saved to Firestore automatically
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
                  disabled={saving}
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
                  disabled={saving}
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: MD Photo - WITH URL/UPLOAD OPTIONS */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaImage /> Managing Director Photo
            </h3>
            
            {/* Image Source Selection */}
            <div className="sdc-admin-form-group">
              <label>Image Source</label>
              <div className="sdc-admin-image-source-buttons">
                <button
                  type="button"
                  className={`sdc-admin-image-source-btn ${imageSource === 'url' ? 'active' : ''}`}
                  onClick={() => setImageSource('url')}
                  disabled={saving}
                >
                  <FaLink /> Use Image URL
                </button>
                <button
                  type="button"
                  className={`sdc-admin-image-source-btn ${imageSource === 'upload' ? 'active' : ''}`}
                  onClick={() => setImageSource('upload')}
                  disabled={saving}
                >
                  <FaUpload /> Upload Image
                </button>
              </div>
            </div>

            {/* URL Input */}
            {imageSource === 'url' && (
              <div className="sdc-admin-form-group">
                <label htmlFor="imageUrl">
                  Image URL <span className="required">*</span>
                </label>
                <input
                  type="url"
                  id="imageUrl"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/md-photo.jpg"
                  required={imageSource === 'url'}
                  className="sdc-admin-input"
                  disabled={saving}
                />
                <small>Paste direct image URL. Recommended for faster saving.</small>
              </div>
            )}

            {/* Upload Input */}
            {imageSource === 'upload' && (
              <div className="sdc-admin-form-group">
                <label>
                  Upload Image <span className="required">*</span>
                  <small> - Max 5MB, JPG/PNG, Portrait orientation</small>
                </label>
                
                <div className="sdc-admin-image-upload-container">
                  {/* Image Preview */}
                  {(imagePreview || formData.mdImage) && (
                    <div className="sdc-admin-image-preview-md">
                      <img 
                        src={getPreviewImage()} 
                        alt="MD Preview" 
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/320x480?text=Image+Error';
                        }}
                      />
                      <button
                        type="button"
                        className="sdc-admin-remove-image"
                        onClick={() => {
                          setImagePreview('');
                          setImageFile(null);
                          setFormData(prev => ({...prev, mdImage: ''}));
                        }}
                        title="Remove image"
                        disabled={saving}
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
                      disabled={saving}
                    />
                    <label 
                      htmlFor="md-image-upload" 
                      className="sdc-admin-upload-label"
                      style={saving ? { opacity: 0.6, cursor: 'not-allowed' } : {}}
                    >
                      <FaUpload className="sdc-admin-upload-icon" />
                      <span>
                        {imageFile ? 'Change Photo' : 'Choose Image'}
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
            )}

            {/* Image Alt Text */}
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
                disabled={saving}
              />
              <small>For accessibility and SEO</small>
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
                disabled={saving}
              />
              <div className="sdc-admin-char-count">
                {formData.highlightQuote.length}/300 characters
              </div>
            </div>

            {/* Paragraphs Management */}
            <div className="sdc-admin-paragraphs-section">
              <div className="sdc-admin-paragraphs-header">
                <h4>Message Paragraphs</h4>
                <button
                  type="button"
                  className="sdc-admin-add-btn"
                  onClick={addParagraph}
                  disabled={saving}
                >
                  + Add Paragraph
                </button>
              </div>

              {formData.paragraphs.map((paragraph, index) => (
                <div className="sdc-admin-paragraph-item" key={index}>
                  <div className="sdc-admin-paragraph-header">
                    <label htmlFor={`paragraph-${index}`}>
                      Paragraph {index + 1} <span className="required">*</span>
                    </label>
                    {formData.paragraphs.length > 1 && (
                      <button
                        type="button"
                        className="sdc-admin-remove-btn"
                        onClick={() => removeParagraph(index)}
                        disabled={saving}
                        title="Remove paragraph"
                      >
                        ×
                      </button>
                    )}
                  </div>
                  <textarea
                    id={`paragraph-${index}`}
                    value={paragraph}
                    onChange={(e) => handleParagraphChange(index, e.target.value)}
                    placeholder={`Enter paragraph ${index + 1} text`}
                    required
                    rows="4"
                    className="sdc-admin-textarea"
                    maxLength="500"
                    disabled={saving}
                  />
                  <div className="sdc-admin-char-count">
                    {paragraph.length}/500 characters
                  </div>
                </div>
              ))}
            </div>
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
                  disabled={saving}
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
                  disabled={saving}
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
                    disabled={saving}
                  />
                  <span className="sdc-admin-checkbox-text">Active (Show on website)</span>
                </label>
              </div>

              <div className="sdc-admin-form-group">
                <button
                  type="button"
                  className="sdc-admin-preview-btn"
                  onClick={() => setShowPreview(!showPreview)}
                  disabled={saving}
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
                <>
                  <FaSave /> Save Changes
                </>
              )}
            </button>
            
            <button 
              type="button" 
              className="sdc-admin-btn-secondary"
              onClick={resetForm}
              disabled={saving}
            >
              <FaUndo /> Reset Form
            </button>
            
            <div className="sdc-admin-form-status">
              {messageId && (
                <p className="sdc-admin-status-message">
                  <FaCheck /> Connected to Firestore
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