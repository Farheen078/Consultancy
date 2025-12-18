// src/components/Admin/AdminPartners.jsx - COMPLETE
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
  FaExternalLinkAlt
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
  
  // Form data
  const [formData, setFormData] = useState({
    // Basic Information
    title: '',
    type: 'Accredited By', // Options: Accredited By, Partners, A Member Of
    description: '',
    websiteUrl: '',
    
    // Media
    image: '',
    logo: '',
    
    // Display Settings
    order: 1,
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
        partnersList.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      setPartners(partnersList);
      setFilteredPartners(partnersList);
      console.log('✅ Loaded', partnersList.length, 'partners from Firestore');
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
    
    setFilteredPartners(filtered);
  }, [searchTerm, partners]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : 
              (name === 'order' ? parseInt(value) || 1 : value)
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
    if (!imageFile) return formData.image;
    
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
      throw error;
    } finally {
      setUploading(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: '',
      type: 'Accredited By',
      description: '',
      websiteUrl: '',
      image: '',
      logo: '',
      order: partners.length + 1,
      active: true
    });
    setImageFile(null);
    setImagePreview('');
    setEditingId(null);
    setShowPreview(false);
  };

  // Validate form
  const validateForm = () => {
    if (!formData.title.trim()) {
      alert('Please enter partner/organization name');
      return false;
    }

    if (!formData.description.trim()) {
      alert('Please enter description');
      return false;
    }

    if (!formData.image && !imageFile) {
      alert('Please upload a logo/image');
      return false;
    }

    return true;
  };

  // Handle form submit (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      let imageUrl = formData.image;
      
      // Upload new image if selected
      if (imageFile) {
        imageUrl = await uploadImage();
      }

      const partnerData = {
        // Basic Information
        title: formData.title.trim(),
        type: formData.type.trim(),
        description: formData.description.trim(),
        websiteUrl: formData.websiteUrl.trim(),
        
        // Media
        image: imageUrl || '',
        logo: imageUrl || '', // Same as image for now
        
        // Display Settings
        order: formData.order,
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
      image: partner.image || '',
      logo: partner.logo || partner.image || '',
      order: partner.order || partners.length + 1,
      active: partner.active !== false
    });
    setEditingId(partner.id);
    setImagePreview(partner.image || '');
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

  // Move partner order
  const moveOrder = async (id, direction) => {
    const partner = partners.find(p => p.id === id);
    if (!partner) return;

    const currentOrder = partner.order || 999;
    let newOrder;
    
    if (direction === 'up') {
      newOrder = currentOrder - 1;
      if (newOrder < 1) return; // Can't go below 1
    } else {
      newOrder = currentOrder + 1;
    }
    
    // Find partner at new order position
    const swapPartner = partners.find(p => (p.order || 999) === newOrder);
    
    try {
      // Update both partners in Firestore
      await updateDoc(doc(db, 'partners', id), { 
        order: newOrder,
        updatedAt: new Date()
      });
      
      if (swapPartner) {
        await updateDoc(doc(db, 'partners', swapPartner.id), { 
          order: currentOrder,
          updatedAt: new Date()
        });
      }
      
      console.log('✅ Changed order for partner:', partner.title);
      fetchPartners();
    } catch (error) {
      console.error('❌ Error updating order:', error);
      alert('Failed to update order: ' + error.message);
    }
  };

  // Preview how it will look
  const renderPreview = () => {
    return (
      <div className="sdc-partner-preview">
        <h3><FaEye /> Preview - How it will appear on website:</h3>
        <div className="sdc-partner-preview-grid">
          <div className="sdc-partner-preview-card">
            {imagePreview && (
              <div className="sdc-partner-preview-image">
                <img src={imagePreview} alt="Partner Preview" />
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
                {formData.description || 'Partner description will appear here...'}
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
                Description <span className="required">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Brief description of the partnership or accreditation"
                required
                rows="3"
                className="sdc-admin-textarea"
                maxLength="200"
              />
              <small>{formData.description.length}/200 characters</small>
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
                  Display Order
                </label>
                <input
                  type="number"
                  id="order"
                  name="order"
                  value={formData.order}
                  onChange={handleInputChange}
                  min="1"
                  className="sdc-admin-input"
                />
                <small>Lower numbers appear first</small>
              </div>
            </div>
          </div>

          {/* SECTION 2: Logo/Image */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaImage /> Logo/Image
            </h3>
            
            <div className="sdc-admin-form-group">
              <label htmlFor="image">
                Partner Logo/Image <span className="required">*</span>
                <small> - Recommended: 200x100px, PNG with transparent background</small>
              </label>
              
              <div className="sdc-admin-image-upload-container">
                {/* Image Preview */}
                {(imagePreview || formData.image) && (
                  <div className="sdc-admin-image-preview">
                    <img 
                      src={imagePreview || formData.image} 
                      alt="Preview" 
                    />
                    <button
                      type="button"
                      className="sdc-admin-remove-image"
                      onClick={() => {
                        setImagePreview('');
                        setImageFile(null);
                        setFormData({...formData, image: ''});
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
                      {imageFile ? 'Change Logo' : 'Upload Partner Logo'}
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
                {filteredPartners.map((partner) => (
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
                        <span className="sdc-admin-order-number">{partner.order || 'N/A'}</span>
                        <button
                          onClick={() => moveOrder(partner.id, 'down')}
                          disabled={partner.order === partners.length}
                          className="sdc-admin-order-btn"
                          title="Move down"
                        >
                          <FaArrowDown />
                        </button>
                      </div>
                    </td>
                    
                    <td className="sdc-admin-logo-cell">
                      {partner.image ? (
                        <img src={partner.image} alt={partner.title} className="sdc-admin-partner-logo" />
                      ) : (
                        <div className="sdc-admin-no-logo">
                          <FaImage />
                          <small>No Logo</small>
                        </div>
                      )}
                    </td>
                    
                    <td className="sdc-admin-info-cell">
                      <div className="sdc-admin-partner-name">
                        <strong>{partner.title}</strong>
                      </div>
                      <small className="sdc-admin-partner-desc">
                        {partner.description?.substring(0, 80)}{partner.description?.length > 80 ? '...' : ''}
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