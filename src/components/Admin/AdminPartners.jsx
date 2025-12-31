// src/components/Admin/AdminPartners.jsx - UPDATED
import React, { useState, useEffect } from 'react';
import { 
  collection, 
  doc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../firebase-config';
import './AdminPartners.css';
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaUpload, 
  FaTimes,
  FaCheck,
  FaEye,
  FaArrowUp,
  FaArrowDown,
  FaSearch,
  FaHandshake,
  FaLink,
  FaImage,
  FaBuilding,
  FaGlobe,
  FaExternalLinkAlt,
  FaExclamationTriangle
} from 'react-icons/fa';

export default function AdminPartners() {
  // State management
  const [partners, setPartners] = useState([]);
  const [filteredPartners, setFilteredPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [imageSource, setImageSource] = useState('url');
  const [imageErrors, setImageErrors] = useState({});
  const [orderError, setOrderError] = useState('');
  
  // Form data
  const [formData, setFormData] = useState({
    // Basic Information
    title: '',
    type: 'Accredited By',
    description: '',
    websiteUrl: '',
    
    // Image URL
    imageUrl: '',
    
    // Display Settings
    order: '',
    active: true
  });

  // Partner types for dropdown
  const partnerTypes = [
    'Accredited By',
    'Partners',
    'A Member Of',
    'Strategic Partners',
    'Education Partners',
    'Certification Bodies'
  ];

  // Fetch all partners from Firestore
  const fetchPartners = async () => {
    setLoading(true);
    try {
      const partnersRef = collection(db, 'partners');
      const q = query(partnersRef, orderBy('order', 'asc'));
      const querySnapshot = await getDocs(q);
      
      const partnersList = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        partnersList.push({
          id: doc.id,
          ...data,
          order: data.order || 999 // Default to high number if no order
        });
      });
      
      // Sort by order
      const sortedPartners = partnersList.sort((a, b) => a.order - b.order);
      
      setPartners(sortedPartners);
      setFilteredPartners(sortedPartners);
      console.log('✅ Loaded', sortedPartners.length, 'partners from Firestore');
      console.log('📋 Partner orders:', sortedPartners.map(p => `${p.title}: ${p.order}`));
    } catch (error) {
      console.error('❌ Error fetching partners:', error);
      alert('Failed to load partners: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load partners on component mount
  useEffect(() => {
    fetchPartners();
  }, []);

  // Calculate next available order number
  const getNextAvailableOrder = () => {
    if (partners.length === 0) return 1;
    
    // Get all existing order numbers
    const existingOrders = partners.map(p => p.order).filter(o => o !== undefined);
    
    if (existingOrders.length === 0) return 1;
    
    // Find the highest order number
    const maxOrder = Math.max(...existingOrders);
    
    // Check for gaps in order numbers
    for (let i = 1; i <= maxOrder + 1; i++) {
      if (!existingOrders.includes(i)) {
        return i;
      }
    }
    
    return maxOrder + 1;
  };

  // Filter partners based on search term
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredPartners(partners);
      return;
    }

    const filtered = partners.filter(partner => 
      partner.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (partner.description && partner.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (partner.type && partner.type.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    
    // Sort filtered partners by order
    const sortedFiltered = filtered.sort((a, b) => a.order - b.order);
    setFilteredPartners(sortedFiltered);
  }, [searchTerm, partners]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : 
              (name === 'order' ? (value === '' ? '' : parseInt(value) || 1) : value)
    }));
    
    // Clear order error when user types
    if (name === 'order') {
      setOrderError('');
    }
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
      
      // Validate file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('Image size should be less than 2MB');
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
    if (!imageFile) return '';
    
    setUploading(true);
    try {
      // Create unique filename
      const fileName = `${Date.now()}_${imageFile.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
      const storageRef = ref(storage, `partners/${fileName}`);
      
      console.log('📤 Uploading partner image:', fileName);
      await uploadBytes(storageRef, imageFile);
      
      const downloadURL = await getDownloadURL(storageRef);
      console.log('✅ Partner image uploaded. URL:', downloadURL);
      
      return downloadURL;
    } catch (error) {
      console.error('❌ Error uploading image:', error);
      alert('Image upload failed: ' + error.message);
      throw error;
    } finally {
      setUploading(false);
    }
  };

  // Reset form
  const resetForm = () => {
    const nextOrder = getNextAvailableOrder();
    setFormData({
      title: '',
      type: 'Accredited By',
      description: '',
      websiteUrl: '',
      imageUrl: '',
      order: nextOrder,
      active: true
    });
    setImageFile(null);
    setImagePreview('');
    setEditingId(null);
    setShowPreview(false);
    setImageSource('url');
    setOrderError('');
  };

  // Check if order number is available
  const isOrderAvailable = (order) => {
    // If editing, check if order is being used by other partners
    if (editingId) {
      const otherPartners = partners.filter(p => p.id !== editingId);
      return !otherPartners.some(p => p.order === order);
    } else {
      return !partners.some(p => p.order === order);
    }
  };

  // Validate form
  const validateForm = () => {
    if (!formData.title.trim()) {
      alert('Please enter partner/organization name');
      return false;
    }

    // Validate order
    const order = parseInt(formData.order);
    if (isNaN(order) || order < 1) {
      setOrderError('Order must be a positive number');
      return false;
    }

    // Check if order is already taken
    if (!isOrderAvailable(order)) {
      setOrderError(`Order ${order} is already taken by another partner`);
      return false;
    }

    // Check if we have at least one image source
    if (imageSource === 'url' && !formData.imageUrl.trim() && !formData.image) {
      alert('Please enter an image URL');
      return false;
    }

    if (imageSource === 'upload' && !imageFile && !formData.image) {
      alert('Please select an image to upload');
      return false;
    }

    return true;
  };

  // Handle form submit (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      let finalImageUrl = '';
      
      if (imageSource === 'upload' && imageFile) {
        // Upload image
        finalImageUrl = await uploadImage();
      } else if (imageSource === 'url' && formData.imageUrl.trim()) {
        // Use URL
        finalImageUrl = formData.imageUrl.trim();
      } else if (formData.image) {
        // Keep existing image if editing
        finalImageUrl = formData.image;
      }

      const order = parseInt(formData.order);

      const partnerData = {
        // Basic Information
        title: formData.title.trim(),
        type: formData.type.trim(),
        description: formData.description.trim(),
        websiteUrl: formData.websiteUrl.trim(),
        
        // Image
        image: finalImageUrl,
        
        // Display Settings
        order: order,
        active: formData.active,
        updatedAt: new Date()
      };

      if (editingId) {
        // Update existing partner in Firestore
        await updateDoc(doc(db, 'partners', editingId), partnerData);
        console.log('✅ Updated partner in Firestore:', editingId);
        alert('✅ Partner updated successfully!');
      } else {
        // Create new partner in Firestore
        partnerData.createdAt = new Date();
        const docRef = await addDoc(collection(db, 'partners'), partnerData);
        console.log('✅ Added new partner to Firestore. ID:', docRef.id);
        alert('✅ Partner added successfully!');
      }

      resetForm();
      fetchPartners(); // Refresh the list
      
    } catch (error) {
      console.error('❌ Error saving partner:', error);
      alert('Failed to save partner: ' + error.message);
    }
  };

  // Edit partner
  const handleEdit = (partner) => {
    setFormData({
      title: partner.title || '',
      type: partner.type || 'Accredited By',
      description: partner.description || '',
      websiteUrl: partner.websiteUrl || '',
      imageUrl: '',
      image: partner.image || '',
      order: partner.order || getNextAvailableOrder(),
      active: partner.active !== false
    });
    setEditingId(partner.id);
    setImagePreview(partner.image || '');
    setImageSource(partner.image ? 'url' : 'url');
    setOrderError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete partner
  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'partners', id));
      console.log('✅ Deleted partner:', id);
      alert('✅ Partner deleted successfully!');
      fetchPartners();
    } catch (error) {
      console.error('❌ Error deleting partner:', error);
      alert('Failed to delete partner: ' + error.message);
    }
  };

  // Toggle active status
  const toggleActive = async (id, currentStatus, title) => {
    try {
      await updateDoc(doc(db, 'partners', id), {
        active: !currentStatus,
        updatedAt: new Date()
      });
      console.log('✅ Updated active status for:', title);
      fetchPartners();
    } catch (error) {
      console.error('❌ Error updating status:', error);
      alert('Failed to update status: ' + error.message);
    }
  };

  // Move partner order up/down - FIXED
  const moveOrder = async (id, direction) => {
    // Get sorted partners
    const sortedPartners = [...partners].sort((a, b) => a.order - b.order);
    const currentIndex = sortedPartners.findIndex(p => p.id === id);
    
    if (direction === 'up' && currentIndex > 0) {
      // Swap with partner above
      const partner = sortedPartners[currentIndex];
      const partnerAbove = sortedPartners[currentIndex - 1];
      
      await swapOrders(partner, partnerAbove);
    } else if (direction === 'down' && currentIndex < sortedPartners.length - 1) {
      // Swap with partner below
      const partner = sortedPartners[currentIndex];
      const partnerBelow = sortedPartners[currentIndex + 1];
      
      await swapOrders(partner, partnerBelow);
    }
  };

  // Swap orders between two partners - FIXED
  const swapOrders = async (partner1, partner2) => {
    try {
      // Temporarily set partner1 to a high number to avoid duplicate
      await updateDoc(doc(db, 'partners', partner1.id), { 
        order: 9999,
        updatedAt: new Date()
      });
      
      // Set partner2 to partner1's original order
      await updateDoc(doc(db, 'partners', partner2.id), { 
        order: partner1.order,
        updatedAt: new Date()
      });
      
      // Set partner1 to partner2's original order
      await updateDoc(doc(db, 'partners', partner1.id), { 
        order: partner2.order,
        updatedAt: new Date()
      });
      
      console.log(`✅ Swapped orders: ${partner1.title} (${partner2.order}) ↔ ${partner2.title} (${partner1.order})`);
      fetchPartners();
    } catch (error) {
      console.error('❌ Error swapping orders:', error);
      alert('Failed to update order: ' + error.message);
    }
  };

  // Get preview image
  const getPreviewImage = () => {
    if (imageSource === 'upload' && imagePreview) {
      return imagePreview;
    } else if (imageSource === 'url' && formData.imageUrl) {
      return formData.imageUrl;
    } else if (formData.image) {
      return formData.image;
    }
    return '';
  };

  // Handle image error
  const handleImageError = (e, imageUrl) => {
    setImageErrors(prev => ({
      ...prev,
      [imageUrl]: true
    }));
    
    if (e.target) {
      e.target.style.display = 'none';
    }
  };

  // Preview how it will look
  const renderPreview = () => {
    const previewImage = getPreviewImage();
    const hasError = imageErrors[previewImage];
    
    return (
      <div className="sdc-partner-preview">
        <h3><FaEye /> Preview - How it will appear on website:</h3>
        <div className="sdc-partner-preview-grid">
          <div className="sdc-partner-preview-card">
            {previewImage && !hasError ? (
              <div className="sdc-partner-preview-image">
                <img 
                  src={previewImage} 
                  alt="Partner Preview" 
                  onError={(e) => handleImageError(e, previewImage)}
                />
              </div>
            ) : (
              <div className="sdc-partner-preview-image preview-error">
                <div className="preview-error-message">
                  <FaImage />
                  <span>Image not available</span>
                </div>
              </div>
            )}
            
            <div className="sdc-partner-preview-content">
              <div className="sdc-partner-preview-type">
                {formData.type || 'Accredited By'}
              </div>
              <h4 className="sdc-partner-preview-title">
                {formData.title || 'Partner Name'}
              </h4>
              <p className="sdc-partner-preview-description">
                {formData.description || 'No description provided'}
              </p>
              
              {formData.websiteUrl && (
                <div className="sdc-partner-preview-link">
                  <FaExternalLinkAlt />
                  <small>Website: {formData.websiteUrl}</small>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Get available order numbers
  const getAvailableOrders = () => {
    const existingOrders = partners.map(p => p.order).filter(o => o !== undefined);
    const maxOrder = existingOrders.length > 0 ? Math.max(...existingOrders) : 0;
    
    const suggestions = [];
    
    for (let i = 1; i <= maxOrder + 3; i++) {
      if (!existingOrders.includes(i)) {
        suggestions.push(i);
      }
    }
    
    return suggestions.slice(0, 5);
  };

  // Component for rendering partner logo
  const PartnerLogo = ({ image, title, className = '' }) => {
    const hasError = imageErrors[image];
    
    if (!image || hasError) {
      return (
        <div className={`sdc-admin-no-logo ${className}`}>
          <FaImage />
          <small>No Logo</small>
        </div>
      );
    }
    
    return (
      <img 
        src={image} 
        alt={title} 
        className={`sdc-admin-partner-logo ${className}`}
        onError={(e) => handleImageError(e, image)}
      />
    );
  };

  // Component for rendering preview image
  const PreviewImage = ({ src, alt, className = '' }) => {
    const hasError = imageErrors[src];
    
    if (!src || hasError) {
      return (
        <div className={`preview-error ${className}`}>
          <FaImage />
          <span>Image not available</span>
        </div>
      );
    }
    
    return (
      <img 
        src={src} 
        alt={alt} 
        className={className}
        onError={(e) => handleImageError(e, src)}
      />
    );
  };

  // Show order suggestions
  const renderOrderSuggestions = () => {
    const availableOrders = getAvailableOrders();
    const currentOrders = partners.map(p => p.order).sort((a, b) => a - b);
    
    return (
      <div className="sdc-order-suggestions">
        <small>Available orders: {availableOrders.join(', ')}</small>
        <br />
        <small>Current orders: {currentOrders.join(', ')}</small>
      </div>
    );
  };

  return (
    <div className="sdc-admin-partners">
      {/* Header */}
      <div className="sdc-admin-partners-header">
        <h1 className="sdc-admin-partners-title">
          <FaHandshake /> {editingId ? '✏️ Edit Partner' : '➕ Add New Partner'}
        </h1>
        <p className="sdc-admin-partners-subtitle">
          Manage accreditation bodies, partners, and memberships displayed on the website.
        </p>
      </div>

      {/* Form Section */}
      <div className="sdc-admin-partners-form-section">
        <form onSubmit={handleSubmit} className="sdc-admin-partners-form">
          
          {/* SECTION 1: Basic Information */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaBuilding /> Basic Information
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="title">
                  Partner/Organization Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="ICEF, British Council, etc."
                  required
                  className="sdc-admin-input"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="type">
                  Type/Category
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="sdc-admin-select"
                >
                  {partnerTypes.map(type => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sdc-admin-form-group">
              <label htmlFor="description">
                Description (Optional)
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Brief description of the partnership or accreditation"
                rows="3"
                className="sdc-admin-textarea"
                maxLength="200"
              />
              <small>{formData.description.length}/200 characters (optional)</small>
            </div>

            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="websiteUrl">
                  Website URL (Optional)
                </label>
                <input
                  type="url"
                  id="websiteUrl"
                  name="websiteUrl"
                  value={formData.websiteUrl}
                  onChange={handleInputChange}
                  placeholder="https://www.example.com"
                  className="sdc-admin-input"
                />
                <small>Link to partner's official website</small>
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="order">
                  Display Order <span className="required">*</span>
                </label>
                <div className="sdc-order-input-container">
                  <input
                    type="number"
                    id="order"
                    name="order"
                    value={formData.order}
                    onChange={handleInputChange}
                    min="1"
                    required
                    className={`sdc-admin-input ${orderError ? 'error' : ''}`}
                  />
                  {orderError && (
                    <div className="sdc-order-error">
                      <FaExclamationTriangle /> {orderError}
                    </div>
                  )}
                </div>
                {renderOrderSuggestions()}
              </div>
            </div>
          </div>

          {/* SECTION 2: Logo/Image */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaImage /> Logo/Image
            </h3>
            
            {/* Image Source Selection */}
            <div className="sdc-admin-form-group">
              <label>Image Source</label>
              <div className="sdc-admin-image-source-buttons">
                <button
                  type="button"
                  className={`sdc-admin-image-source-btn ${imageSource === 'url' ? 'active' : ''}`}
                  onClick={() => setImageSource('url')}
                >
                  Use Image URL
                </button>
                <button
                  type="button"
                  className={`sdc-admin-image-source-btn ${imageSource === 'upload' ? 'active' : ''}`}
                  onClick={() => setImageSource('upload')}
                >
                  Upload Image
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
                  placeholder="https://example.com/logo.png"
                  required={imageSource === 'url'}
                  className="sdc-admin-input"
                />
                <small>Paste direct image URL (JPG, PNG, SVG). Recommended for faster saving.</small>
              </div>
            )}

            {/* Upload Input */}
            {imageSource === 'upload' && (
              <div className="sdc-admin-form-group">
                <label htmlFor="image">
                  Upload Image <span className="required">*</span>
                  <small> - Max 2MB, JPG/PNG/SVG</small>
                </label>
                
                <div className="sdc-admin-image-upload-container">
                  {/* Image Preview */}
                  {(imagePreview || formData.image) && (
                    <div className="sdc-admin-image-preview">
                      <PreviewImage 
                        src={imagePreview || formData.image} 
                        alt="Preview" 
                      />
                      <button
                        type="button"
                        className="sdc-admin-remove-image"
                        onClick={() => {
                          setImagePreview('');
                          setImageFile(null);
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
                      id="image-upload"
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="sdc-admin-file-input"
                    />
                    <label htmlFor="image-upload" className="sdc-admin-upload-label">
                      <FaUpload className="sdc-admin-upload-icon" />
                      <span>
                        {imageFile ? 'Change Image' : 'Choose Image'}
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

            {/* Preview Image */}
            {(imagePreview || formData.imageUrl || formData.image) && (
              <div className="sdc-admin-form-group">
                <label>Preview:</label>
                <div className="sdc-admin-current-preview">
                  <PreviewImage 
                    src={getPreviewImage()} 
                    alt="Current Preview" 
                  />
                </div>
              </div>
            )}
          </div>

          {/* SECTION 3: Display Settings */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              ⚙️ Display Settings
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
              disabled={uploading}
            >
              {uploading ? (
                <>
                  <div className="sdc-admin-spinner-small"></div>
                  Uploading...
                </>
              ) : editingId ? (
                <>Update Partner <FaCheck /></>
              ) : (
                <>Add Partner <FaPlus /></>
              )}
            </button>
            
            {editingId && (
              <button 
                type="button" 
                className="sdc-admin-btn-secondary"
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}
            
            <button 
              type="button" 
              className="sdc-admin-btn-secondary"
              onClick={resetForm}
            >
              Reset Form
            </button>
          </div>
        </form>
      </div>

      {/* Partners List */}
      <div className="sdc-admin-partners-list-section">
        <div className="sdc-admin-list-header">
          <h2>
            <FaHandshake /> Existing Partners ({filteredPartners.length})
            <small> - All data fetched from Firebase Firestore</small>
          </h2>
          <div className="sdc-admin-list-actions">
            <div className="sdc-admin-search-container">
              <FaSearch className="sdc-admin-search-icon" />
              <input
                type="text"
                placeholder="Search partners..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="sdc-admin-search-input"
              />
            </div>
            <button 
              className="sdc-admin-refresh-btn"
              onClick={fetchPartners}
              disabled={loading}
              title="Refresh from Firestore"
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="sdc-admin-loading">
            <div className="sdc-admin-spinner"></div>
            <p>Loading partners from Firebase...</p>
          </div>
        ) : filteredPartners.length === 0 ? (
          <div className="sdc-admin-empty-state">
            <p>📭 {searchTerm ? 'No partners found matching your search.' : 'No partners found in Firestore. Add your first partner above!'}</p>
          </div>
        ) : (
          <div className="sdc-admin-partners-table-container">
            <table className="sdc-admin-partners-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Logo</th>
                  <th>Partner Details</th>
                  <th>Type</th>
                  <th>Website</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPartners.sort((a, b) => a.order - b.order).map((partner) => (
                  <tr key={partner.id} className={!partner.active ? 'inactive' : ''}>
                    <td className="sdc-admin-order-cell">
                      <div className="sdc-admin-order-controls">
                        <button
                          onClick={() => moveOrder(partner.id, 'up')}
                          disabled={partner.order === 1}
                          className="sdc-admin-order-btn"
                          title="Move up"
                        >
                          <FaArrowUp />
                        </button>
                        <span className="sdc-admin-order-number">{partner.order}</span>
                        <button
                          onClick={() => moveOrder(partner.id, 'down')}
                          disabled={partner.order === partners[partners.length - 1]?.order}
                          className="sdc-admin-order-btn"
                          title="Move down"
                        >
                          <FaArrowDown />
                        </button>
                      </div>
                    </td>
                    
                    <td className="sdc-admin-logo-cell">
                      <PartnerLogo 
                        image={partner.image} 
                        title={partner.title} 
                      />
                    </td>
                    
                    <td className="sdc-admin-info-cell">
                      <div className="sdc-admin-partner-name">
                        <strong>{partner.title}</strong>
                      </div>
                      <small className="sdc-admin-partner-desc">
                        {partner.description?.substring(0, 80) || 'No description'}
                        {partner.description?.length > 80 ? '...' : ''}
                      </small>
                      <br />
                      <small className="sdc-admin-date">
                        Added: {partner.createdAt?.toDate?.().toLocaleDateString() || 'N/A'}
                      </small>
                    </td>
                    
                    <td className="sdc-admin-type-cell">
                      <div className="sdc-admin-type-tag">
                        {partner.type || 'Accredited By'}
                      </div>
                    </td>
                    
                    <td className="sdc-admin-website-cell">
                      {partner.websiteUrl ? (
                        <a 
                          href={partner.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sdc-admin-website-link"
                        >
                          <FaExternalLinkAlt /> Visit
                        </a>
                      ) : (
                        <span className="sdc-admin-no-website">No website</span>
                      )}
                    </td>
                    
                    <td className="sdc-admin-status-cell">
                      <button
                        onClick={() => toggleActive(partner.id, partner.active, partner.title)}
                        className={`sdc-admin-status-btn ${partner.active ? 'active' : 'inactive'}`}
                      >
                        {partner.active ? '✅ Active' : '❌ Hidden'}
                      </button>
                    </td>
                    
                    <td className="sdc-admin-actions-cell">
                      <div className="sdc-admin-action-buttons">
                        <button
                          onClick={() => handleEdit(partner)}
                          className="sdc-adminpartner-edit-btn"
                          title="Edit"
                        >
                          <FaEdit /> Edit
                        </button>
                        
                        <button
                          onClick={() => handleDelete(partner.id, partner.title)}
                          className="sdc-adminpartner-delete-btn"
                          title="Delete"
                        >
                          <FaTrash /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <div className="sdc-admin-table-footer">
              <p>
                Showing {filteredPartners.length} of {partners.length} partners.
                {searchTerm && ' (Filtered by search)'}
                Active partners will appear on the public website.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}