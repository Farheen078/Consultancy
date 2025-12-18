// src/components/Admin/AdminTestimonials.jsx - COMPLETE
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
import './AdminTestimonials.css';
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaUpload, 
  FaTimes,
  FaSort,
  FaCheck,
  FaEye,
  FaArrowUp,
  FaArrowDown
} from 'react-icons/fa';

export default function AdminTestimonials() {
  // State management
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  
  // Form data
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    quote: '',
    image: '',
    order: 1,
    active: true
  });

  // Fetch all testimonials from Firestore
  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const testimonialsRef = collection(db, 'testimonials');
      const q = query(testimonialsRef, orderBy('order', 'asc'));
      const querySnapshot = await getDocs(q);
      
      const testimonialsList = [];
      querySnapshot.forEach((doc) => {
        testimonialsList.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      setTestimonials(testimonialsList);
      console.log('✅ Loaded', testimonialsList.length, 'testimonials from Firestore');
    } catch (error) {
      console.error('❌ Error fetching testimonials:', error);
      alert('Failed to load testimonials: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load testimonials on component mount
  useEffect(() => {
    fetchTestimonials();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : 
              (name === 'order' ? parseInt(value) || 1 : value)
    });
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
      const storageRef = ref(storage, `testimonials/${fileName}`);
      
      console.log('📤 Uploading image:', fileName);
      await uploadBytes(storageRef, imageFile);
      
      const downloadURL = await getDownloadURL(storageRef);
      console.log('✅ Image uploaded. URL:', downloadURL);
      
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
      name: '',
      role: '',
      quote: '',
      image: '',
      order: testimonials.length + 1,
      active: true
    });
    setImageFile(null);
    setImagePreview('');
    setEditingId(null);
    setShowPreview(false);
  };

  // Handle form submit (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name.trim() || !formData.role.trim() || !formData.quote.trim()) {
      alert('Please fill in all required fields: Name, Role, and Testimonial');
      return;
    }

    if (formData.quote.length < 20) {
      alert('Testimonial quote should be at least 20 characters long');
      return;
    }

    try {
      let imageUrl = formData.image;
      
      // Upload new image if selected
      if (imageFile) {
        imageUrl = await uploadImage();
      }

      const testimonialData = {
        name: formData.name.trim(),
        role: formData.role.trim(),
        quote: formData.quote.trim(),
        image: imageUrl || '',
        order: formData.order,
        active: formData.active,
        updatedAt: new Date()
      };

      if (editingId) {
        // Update existing testimonial in Firestore
        await updateDoc(doc(db, 'testimonials', editingId), testimonialData);
        console.log('✅ Updated testimonial in Firestore:', editingId);
        alert('✅ Testimonial updated successfully!');
      } else {
        // Create new testimonial in Firestore
        testimonialData.createdAt = new Date();
        const docRef = await addDoc(collection(db, 'testimonials'), testimonialData);
        console.log('✅ Added new testimonial to Firestore. ID:', docRef.id);
        alert('✅ Testimonial added successfully!');
      }

      resetForm();
      fetchTestimonials(); // Refresh the list
      
    } catch (error) {
      console.error('❌ Error saving testimonial:', error);
      alert('Failed to save testimonial: ' + error.message);
    }
  };

  // Edit testimonial
  const handleEdit = (testimonial) => {
    setFormData({
      name: testimonial.name || '',
      role: testimonial.role || '',
      quote: testimonial.quote || '',
      image: testimonial.image || '',
      order: testimonial.order || testimonials.length + 1,
      active: testimonial.active !== false // default to true
    });
    setEditingId(testimonial.id);
    setImagePreview(testimonial.image || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete testimonial
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'testimonials', id));
      console.log('✅ Deleted testimonial:', id);
      alert('✅ Testimonial deleted successfully!');
      fetchTestimonials();
    } catch (error) {
      console.error('❌ Error deleting testimonial:', error);
      alert('Failed to delete testimonial: ' + error.message);
    }
  };

  // Toggle active status
  const toggleActive = async (id, currentStatus, name) => {
    try {
      await updateDoc(doc(db, 'testimonials', id), {
        active: !currentStatus,
        updatedAt: new Date()
      });
      console.log('✅ Updated active status for:', name);
      fetchTestimonials();
    } catch (error) {
      console.error('❌ Error updating status:', error);
      alert('Failed to update status: ' + error.message);
    }
  };

  // Move testimonial order
  const moveOrder = async (id, direction) => {
    const testimonial = testimonials.find(t => t.id === id);
    if (!testimonial) return;

    const currentOrder = testimonial.order;
    let newOrder;
    
    if (direction === 'up') {
      newOrder = currentOrder - 1;
      if (newOrder < 1) return; // Can't go below 1
    } else {
      newOrder = currentOrder + 1;
      if (newOrder > testimonials.length) return; // Can't go above max
    }
    
    // Find testimonial at new order position
    const swapTestimonial = testimonials.find(t => t.order === newOrder);
    
    try {
      // Update both testimonials in Firestore
      await updateDoc(doc(db, 'testimonials', id), { 
        order: newOrder,
        updatedAt: new Date()
      });
      
      if (swapTestimonial) {
        await updateDoc(doc(db, 'testimonials', swapTestimonial.id), { 
          order: currentOrder,
          updatedAt: new Date()
        });
      }
      
      console.log('✅ Changed order for testimonial:', testimonial.name);
      fetchTestimonials();
    } catch (error) {
      console.error('❌ Error updating order:', error);
      alert('Failed to update order: ' + error.message);
    }
  };

  // Preview how it will look
  const renderPreview = () => {
    return (
      <div className="sdc-testimonial-preview">
        <h3>Preview:</h3>
        <div className="sdc-testimonial-preview-card">
          <div className="sdc-testimonial-preview-header">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" />
            ) : (
              <div className="sdc-testimonial-preview-avatar">
                {formData.name ? formData.name.charAt(0).toUpperCase() : '?'}
              </div>
            )}
            <div>
              <h4>{formData.name || 'Client Name'}</h4>
              <p>{formData.role || 'Role/Position'}</p>
            </div>
          </div>
          <p className="sdc-testimonial-preview-quote">
            "{formData.quote || 'Testimonial quote will appear here...'}"
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="sdc-admin-testimonials">
      {/* Header */}
      <div className="sdc-admin-testimonials-header">
        <h1 className="sdc-admin-testimonials-title">
          {editingId ? '✏️ Edit Testimonial' : '➕ Add New Testimonial'}
        </h1>
        <p className="sdc-admin-testimonials-subtitle">
          Manage student testimonials displayed on the website. All data is stored in Firebase.
        </p>
      </div>

      {/* Form Section */}
      <div className="sdc-admin-testimonials-form-section">
        <form onSubmit={handleSubmit} className="sdc-admin-testimonials-form">
          <div className="sdc-admin-form-row">
            <div className="sdc-admin-form-group">
              <label htmlFor="name">
                Client Name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                required
                className="sdc-admin-input"
              />
            </div>

            <div className="sdc-admin-form-group">
              <label htmlFor="role">
                Role/Position <span className="required">*</span>
              </label>
              <input
                type="text"
                id="role"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                placeholder="Student - Canada"
                required
                className="sdc-admin-input"
              />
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
                max={testimonials.length + 1}
                className="sdc-admin-input"
              />
              <small>Lower numbers appear first</small>
            </div>
          </div>

          <div className="sdc-admin-form-group">
            <label htmlFor="quote">
              Testimonial Quote <span className="required">*</span>
            </label>
            <textarea
              id="quote"
              name="quote"
              value={formData.quote}
              onChange={handleInputChange}
              placeholder='"SDC helped me every step of the way. Their counseling and documentation support were excellent."'
              required
              rows="4"
              className="sdc-admin-textarea"
              maxLength="500"
            />
            <small>{formData.quote.length}/500 characters</small>
          </div>

          {/* Image Upload Section */}
          <div className="sdc-admin-form-group">
            <label htmlFor="image">
              Client Photo (Optional)
              <small> - Recommended: 200x200px, JPG or PNG, max 5MB</small>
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
                    {imageFile ? 'Change Image' : 'Upload Photo'}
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
                <>Update Testimonial <FaCheck /></>
              ) : (
                <>Add Testimonial <FaPlus /></>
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
          </div>
        </form>
      </div>

      {/* Testimonials List */}
      <div className="sdc-admin-testimonials-list-section">
        <div className="sdc-admin-list-header">
          <h2>
            Existing Testimonials ({testimonials.length})
            <small> - All data fetched from Firebase Firestore</small>
          </h2>
          <div className="sdc-admin-list-actions">
            <button 
              className="sdc-admin-refresh-btn"
              onClick={fetchTestimonials}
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
            <p>Loading testimonials from Firebase...</p>
          </div>
        ) : testimonials.length === 0 ? (
          <div className="sdc-admin-empty-state">
            <p>📭 No testimonials found in Firestore. Add your first testimonial above!</p>
          </div>
        ) : (
          <div className="sdc-admin-testimonials-table-container">
            <table className="sdc-admin-testimonials-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Photo</th>
                  <th>Name & Role</th>
                  <th>Testimonial</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {testimonials.map((testimonial) => (
                  <tr key={testimonial.id} className={!testimonial.active ? 'inactive' : ''}>
                    <td className="sdc-admin-order-cell">
                      <div className="sdc-admin-order-controls">
                        <button
                          onClick={() => moveOrder(testimonial.id, 'up')}
                          disabled={testimonial.order === 1}
                          className="sdc-admin-order-btn"
                          title="Move up"
                        >
                          <FaArrowUp />
                        </button>
                        <span className="sdc-admin-order-number">{testimonial.order}</span>
                        <button
                          onClick={() => moveOrder(testimonial.id, 'down')}
                          disabled={testimonial.order === testimonials.length}
                          className="sdc-admin-order-btn"
                          title="Move down"
                        >
                          <FaArrowDown />
                        </button>
                      </div>
                    </td>
                    
                    <td className="sdc-admin-photo-cell">
                      {testimonial.image ? (
                        <img src={testimonial.image} alt={testimonial.name} />
                      ) : (
                        <div className="sdc-admin-avatar">
                          {testimonial.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </td>
                    
                    <td className="sdc-admin-info-cell">
                      <strong>{testimonial.name}</strong>
                      <br />
                      <small>{testimonial.role}</small>
                      <br />
                      <small className="sdc-admin-date">
                        Added: {testimonial.createdAt?.toDate?.().toLocaleDateString() || 'N/A'}
                      </small>
                    </td>
                    
                    <td className="sdc-admin-quote-cell">
                      <div className="sdc-admin-quote-text">
                        "{testimonial.quote.substring(0, 100)}{testimonial.quote.length > 100 ? '...' : ''}"
                      </div>
                    </td>
                    
                    <td className="sdc-admin-status-cell">
                      <button
                        onClick={() => toggleActive(testimonial.id, testimonial.active, testimonial.name)}
                        className={`sdc-admin-status-btn ${testimonial.active ? 'active' : 'inactive'}`}
                      >
                        {testimonial.active ? '✅ Active' : '❌ Hidden'}
                      </button>
                    </td>
                    
                    <td className="sdc-admin-actions-cell">
                      <div className="sdc-admin-action-buttons">
                        <button
                          onClick={() => handleEdit(testimonial)}
                          className="sdc-admintestimonial-edit-btn"
                          title="Edit"
                        >
                          <FaEdit /> Edit
                        </button>
                        
                        <button
                          onClick={() => handleDelete(testimonial.id, testimonial.name)}
                          className="sdc-admintestimonial-delete-btn"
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
                Showing {testimonials.length} testimonials from Firestore.
                Active testimonials will appear on the public website.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}