// src/components/Admin/AdminBlogs.jsx - COMPLETE
import React, { useState, useEffect } from 'react';
import { 
  collection, 
  doc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../firebase-config';
import './AdminBlogs.css';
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
  FaNewspaper,
  FaCalendar,
  FaUser,
  FaTag,
  FaImage,
  FaLink,
  FaGlobe,
  FaFileAlt,
  FaSort,
  FaEyeSlash,
  FaStar,
  FaRegStar
} from 'react-icons/fa';

export default function AdminBlogs() {
  // State management
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form data matching your database fields
  const [formData, setFormData] = useState({
    // Basic Information
    title: '',
    slug: '',
    shortDescription: '',
    content: '',
    author: 'SDC Education Team',
    category: 'Study Guide',
    
    // Media
    image: '',
    
    // Date (will be converted to Firestore Timestamp)
    date: new Date(),
    
    // SEO & Display
    metaTitle: '',
    metaDescription: '',
    keywords: '',
    order: 1,
    active: true
  });

  // Categories for dropdown
  const blogCategories = [
    'Study Guide',
    'Study Destinations',
    'Study Abroad',
    'Admissions',
    'Visa Support',
    'Financial Support',
    'Test Preparation',
    'Career Guidance',
    'Student Life',
    'Scholarships'
  ];

  // Fetch all blogs from Firestore
  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const blogsRef = collection(db, 'blogs');
      const q = query(blogsRef, orderBy('order', 'asc'));
      const querySnapshot = await getDocs(q);
      
      const blogsList = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        blogsList.push({
          id: doc.id,
          ...data,
          // Convert Firestore timestamp to Date if exists
          date: data.date?.toDate?.() || new Date()
        });
      });
      
      // Sort by order
      blogsList.sort((a, b) => (a.order || 999) - (b.order || 999));
      
      setBlogs(blogsList);
      setFilteredBlogs(blogsList);
      console.log('✅ Loaded', blogsList.length, 'blogs from Firestore');
    } catch (error) {
      console.error('❌ Error fetching blogs:', error);
      alert('Failed to load blogs: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load blogs on component mount
  useEffect(() => {
    fetchBlogs();
  }, []);

  // Filter blogs based on search term
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredBlogs(blogs);
      return;
    }

    const filtered = blogs.filter(blog => 
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (blog.shortDescription && blog.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (blog.category && blog.category.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (blog.author && blog.author.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (blog.content && blog.content.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    
    setFilteredBlogs(filtered);
  }, [searchTerm, blogs]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Auto-generate slug from title
    if (name === 'title') {
      const slug = value.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
        .substring(0, 100);
      setFormData(prev => ({
        ...prev,
        [name]: value,
        slug: slug
      }));
    } else if (name === 'date') {
      // Handle date input
      setFormData(prev => ({
        ...prev,
        date: new Date(value)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : 
                (name === 'order' ? parseInt(value) || 1 : value)
      }));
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
      const storageRef = ref(storage, `blogs/${fileName}`);
      
      console.log('📤 Uploading blog image:', fileName);
      await uploadBytes(storageRef, imageFile);
      
      const downloadURL = await getDownloadURL(storageRef);
      console.log('✅ Blog image uploaded. URL:', downloadURL);
      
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
      slug: '',
      shortDescription: '',
      content: '',
      author: 'SDC Education Team',
      category: 'Study Guide',
      image: '',
      date: new Date(),
      metaTitle: '',
      metaDescription: '',
      keywords: '',
      order: blogs.length + 1,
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
      alert('Please enter blog title');
      return false;
    }

    if (!formData.shortDescription.trim()) {
      alert('Please enter short description');
      return false;
    }

    if (!formData.content.trim()) {
      alert('Please enter blog content');
      return false;
    }

    if (formData.shortDescription.length < 30) {
      alert('Short description should be at least 30 characters long');
      return false;
    }

    if (formData.content.length < 100) {
      alert('Blog content should be at least 100 characters long');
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

      const blogData = {
        // Basic Information
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        shortDescription: formData.shortDescription.trim(),
        content: formData.content.trim(),
        author: formData.author.trim() || 'SDC Education Team',
        category: formData.category.trim() || 'Study Guide',
        
        // Media
        image: imageUrl || '',
        
        // Date (convert to Firestore Timestamp)
        date: Timestamp.fromDate(new Date(formData.date)),
        
        // SEO & Display
        metaTitle: formData.metaTitle.trim() || formData.title.trim(),
        metaDescription: formData.metaDescription.trim() || formData.shortDescription.trim(),
        keywords: formData.keywords.trim(),
        order: formData.order,
        active: formData.active,
        updatedAt: Timestamp.now()
      };

      if (editingId) {
        // Update existing blog in Firestore
        await updateDoc(doc(db, 'blogs', editingId), blogData);
        console.log('✅ Updated blog in Firestore:', editingId);
        alert('✅ Blog updated successfully!');
      } else {
        // Create new blog in Firestore
        blogData.createdAt = Timestamp.now();
        const docRef = await addDoc(collection(db, 'blogs'), blogData);
        console.log('✅ Added new blog to Firestore. ID:', docRef.id);
        alert('✅ Blog added successfully!');
      }

      resetForm();
      fetchBlogs(); // Refresh the list
      
    } catch (error) {
      console.error('❌ Error saving blog:', error);
      alert('Failed to save blog: ' + error.message);
    }
  };

  // Edit blog
  const handleEdit = (blog) => {
    setFormData({
      title: blog.title || '',
      slug: blog.slug || '',
      shortDescription: blog.shortDescription || '',
      content: blog.content || '',
      author: blog.author || 'SDC Education Team',
      category: blog.category || 'Study Guide',
      image: blog.image || '',
      date: blog.date ? new Date(blog.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      metaTitle: blog.metaTitle || '',
      metaDescription: blog.metaDescription || '',
      keywords: blog.keywords || '',
      order: blog.order || blogs.length + 1,
      active: blog.active !== false
    });
    setEditingId(blog.id);
    setImagePreview(blog.image || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete blog
  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'blogs', id));
      console.log('✅ Deleted blog:', id);
      alert('✅ Blog deleted successfully!');
      fetchBlogs();
    } catch (error) {
      console.error('❌ Error deleting blog:', error);
      alert('Failed to delete blog: ' + error.message);
    }
  };

  // Toggle active status
  const toggleActive = async (id, currentStatus, title) => {
    try {
      await updateDoc(doc(db, 'blogs', id), {
        active: !currentStatus,
        updatedAt: Timestamp.now()
      });
      console.log('✅ Updated active status for:', title);
      fetchBlogs();
    } catch (error) {
      console.error('❌ Error updating status:', error);
      alert('Failed to update status: ' + error.message);
    }
  };

  // Move blog order
  const moveOrder = async (id, direction) => {
    const blog = blogs.find(b => b.id === id);
    if (!blog) return;

    const currentOrder = blog.order || 999;
    let newOrder;
    
    if (direction === 'up') {
      newOrder = currentOrder - 1;
      if (newOrder < 1) return; // Can't go below 1
    } else {
      newOrder = currentOrder + 1;
    }
    
    // Find blog at new order position
    const swapBlog = blogs.find(b => (b.order || 999) === newOrder);
    
    try {
      // Update both blogs in Firestore
      await updateDoc(doc(db, 'blogs', id), { 
        order: newOrder,
        updatedAt: Timestamp.now()
      });
      
      if (swapBlog) {
        await updateDoc(doc(db, 'blogs', swapBlog.id), { 
          order: currentOrder,
          updatedAt: Timestamp.now()
        });
      }
      
      console.log('✅ Changed order for blog:', blog.title);
      fetchBlogs();
    } catch (error) {
      console.error('❌ Error updating order:', error);
      alert('Failed to update order: ' + error.message);
    }
  };

  // Format date for display
  const formatDate = (date) => {
    if (!date) return 'N/A';
    const d = date instanceof Date ? date : new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Preview how it will look on frontend
  const renderPreview = () => {
    return (
      <div className="sdc-blog-preview">
        <h3><FaEye /> Preview - How it will appear on website:</h3>
        <div className="sdc-blog-preview-card">
          <div className="sdc-blog-preview-header">
            {imagePreview && (
              <div className="sdc-blog-preview-image">
                <img src={imagePreview} alt="Blog Preview" />
              </div>
            )}
            
            <div className="sdc-blog-preview-content">
              <div className="sdc-blog-preview-meta">
                <span className="sdc-blog-preview-category">
                  <FaTag /> {formData.category || 'Study Guide'}
                </span>
                <span className="sdc-blog-preview-date">
                  <FaCalendar /> {formatDate(formData.date)}
                </span>
                <span className="sdc-blog-preview-author">
                  <FaUser /> {formData.author || 'SDC Education Team'}
                </span>
              </div>
              
              <h4 className="sdc-blog-preview-title">
                {formData.title || 'Blog Title'}
              </h4>
              
              <p className="sdc-blog-preview-excerpt">
                {formData.shortDescription || 'Short description will appear here...'}
              </p>
              
              <div className="sdc-blog-preview-readmore">
                Read More →
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="sdc-admin-blogs">
      {/* Header */}
      <div className="sdc-admin-blogs-header">
        <h1 className="sdc-admin-blogs-title">
          <FaNewspaper /> {editingId ? '✏️ Edit Blog' : '➕ Add New Blog'}
        </h1>
        <p className="sdc-admin-blogs-subtitle">
          Manage blog articles displayed on the website. All data syncs with Firebase Firestore.
        </p>
      </div>

      {/* Form Section */}
      <div className="sdc-admin-blogs-form-section">
        <form onSubmit={handleSubmit} className="sdc-admin-blogs-form">
          
          {/* SECTION 1: Basic Information */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaFileAlt /> Basic Information
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="title">
                  Blog Title <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Study in USA: Complete Guide for 2025"
                  required
                  className="sdc-admin-input"
                />
                {formData.slug && (
                  <small className="sdc-admin-slug-preview">
                    Slug: {formData.slug}
                  </small>
                )}
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="author">
                  Author
                </label>
                <input
                  type="text"
                  id="author"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  placeholder="SDC Education Team"
                  className="sdc-admin-input"
                />
              </div>
            </div>

            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="category">
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="sdc-admin-select"
                >
                  {blogCategories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="date">
                  Publish Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date instanceof Date ? formData.date.toISOString().split('T')[0] : formData.date}
                  onChange={handleInputChange}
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
                  className="sdc-admin-input"
                />
                <small>Lower numbers appear first</small>
              </div>
            </div>
          </div>

          {/* SECTION 2: Descriptions */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              📝 Descriptions
            </h3>
            
            <div className="sdc-admin-form-group">
              <label htmlFor="shortDescription">
                Short Description <span className="required">*</span>
              </label>
              <textarea
                id="shortDescription"
                name="shortDescription"
                value={formData.shortDescription}
                onChange={handleInputChange}
                placeholder="Brief overview of the blog article (appears in blog cards)"
                required
                rows="3"
                className="sdc-admin-textarea"
                maxLength="200"
              />
              <small>{formData.shortDescription.length}/200 characters (Appears in blog cards)</small>
            </div>

            <div className="sdc-admin-form-group">
              <label htmlFor="content">
                Blog Content <span className="required">*</span>
              </label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                placeholder="Write your complete blog article here..."
                required
                rows="10"
                className="sdc-admin-textarea"
              />
              <small>{formData.content.length} characters</small>
            </div>
          </div>

          {/* SECTION 3: Image */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaImage /> Featured Image
            </h3>
            
            <div className="sdc-admin-form-group">
              <label htmlFor="image">
                Blog Image (Optional)
                <small> - Recommended: 800x400px, JPG or PNG, max 5MB</small>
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
                      {imageFile ? 'Change Image' : 'Upload Blog Image'}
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

          {/* SECTION 4: SEO & Display */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              🔍 SEO & Display Settings
            </h3>
            
            <div className="sdc-admin-form-group">
              <label htmlFor="metaTitle">
                Meta Title (SEO)
              </label>
              <input
                type="text"
                id="metaTitle"
                name="metaTitle"
                value={formData.metaTitle}
                onChange={handleInputChange}
                placeholder="Study in USA from Nepal 2025: Tuition, Living Costs & Tips"
                className="sdc-admin-input"
              />
              <small>Title that appears in Google search results</small>
            </div>

            <div className="sdc-admin-form-group">
              <label htmlFor="metaDescription">
                Meta Description (SEO)
              </label>
              <textarea
                id="metaDescription"
                name="metaDescription"
                value={formData.metaDescription}
                onChange={handleInputChange}
                placeholder="Complete guide to studying in USA from Nepal. Learn about universities, costs, requirements, and opportunities for international students."
                rows="2"
                className="sdc-admin-textarea"
              />
              <small>Description that appears in Google search results (150-160 characters)</small>
            </div>

            <div className="sdc-admin-form-group">
              <label htmlFor="keywords">
                SEO Keywords
              </label>
              <input
                type="text"
                id="keywords"
                name="keywords"
                value={formData.keywords}
                onChange={handleInputChange}
                placeholder="study in usa, usa universities, usa student visa, study abroad"
                className="sdc-admin-input"
              />
              <small>Comma separated keywords for SEO</small>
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
                <>Update Blog <FaCheck /></>
              ) : (
                <>Add Blog <FaPlus /></>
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

      {/* Blogs List */}
      <div className="sdc-admin-blogs-list-section">
        <div className="sdc-admin-list-header">
          <h2>
            <FaNewspaper /> Existing Blogs ({filteredBlogs.length})
            <small> - All data fetched from Firebase Firestore</small>
          </h2>
          <div className="sdc-admin-list-actions">
            <div className="sdc-admin-search-container">
              <FaSearch className="sdc-admin-search-icon" />
              <input
                type="text"
                placeholder="Search blogs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="sdc-admin-search-input"
              />
            </div>
            <button 
              className="sdc-admin-refresh-btn"
              onClick={fetchBlogs}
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
            <p>Loading blogs from Firebase...</p>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="sdc-admin-empty-state">
            <p>📭 {searchTerm ? 'No blogs found matching your search.' : 'No blogs found in Firestore. Add your first blog above!'}</p>
          </div>
        ) : (
          <div className="sdc-admin-blogs-table-container">
            <table className="sdc-admin-blogs-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Image</th>
                  <th>Title & Description</th>
                  <th>Category & Author</th>
                  <th>Publish Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBlogs.map((blog) => (
                  <tr key={blog.id} className={!blog.active ? 'inactive' : ''}>
                    <td className="sdc-admin-order-cell">
                      <div className="sdc-admin-order-controls">
                        <button
                          onClick={() => moveOrder(blog.id, 'up')}
                          disabled={blog.order === 1}
                          className="sdc-admin-order-btn"
                          title="Move up"
                        >
                          <FaArrowUp />
                        </button>
                        <span className="sdc-admin-order-number">{blog.order || 'N/A'}</span>
                        <button
                          onClick={() => moveOrder(blog.id, 'down')}
                          disabled={blog.order === blogs.length}
                          className="sdc-admin-order-btn"
                          title="Move down"
                        >
                          <FaArrowDown />
                        </button>
                      </div>
                    </td>
                    
                    <td className="sdc-admin-image-cell">
                      {blog.image ? (
                        <img src={blog.image} alt={blog.title} className="sdc-admin-blog-thumbnail" />
                      ) : (
                        <div className="sdc-admin-no-image">
                          <FaImage />
                          <small>No Image</small>
                        </div>
                      )}
                    </td>
                    
                    <td className="sdc-admin-info-cell">
                      <div className="sdc-admin-blog-name">
                        <strong>{blog.title}</strong>
                        {blog.image && (
                          <span className="sdc-admin-has-image" title="Has featured image">🖼️</span>
                        )}
                      </div>
                      <small className="sdc-admin-blog-desc">
                        {blog.shortDescription?.substring(0, 80)}{blog.shortDescription?.length > 80 ? '...' : ''}
                      </small>
                      <br />
                      <small className="sdc-admin-date">
                        Updated: {blog.updatedAt?.toDate?.().toLocaleDateString() || 'N/A'}
                      </small>
                    </td>
                    
                    <td className="sdc-admin-category-cell">
                      <div className="sdc-admin-category-tag">
                        {blog.category || 'Study Guide'}
                      </div>
                      <div className="sdc-admin-author-name">
                        <FaUser /> {blog.author || 'SDC Education Team'}
                      </div>
                    </td>
                    
                    <td className="sdc-admin-date-cell">
                      <div className="sdc-admin-publish-date">
                        {formatDate(blog.date)}
                      </div>
                    </td>
                    
                    <td className="sdc-admin-status-cell">
                      <button
                        onClick={() => toggleActive(blog.id, blog.active, blog.title)}
                        className={`sdc-admin-status-btn ${blog.active ? 'active' : 'inactive'}`}
                      >
                        {blog.active ? '✅ Active' : '❌ Hidden'}
                      </button>
                    </td>
                    
                    <td className="sdc-admin-actions-cell">
                      <div className="sdc-admin-action-buttons">
                        <button
                          onClick={() => handleEdit(blog)}
                          className="sdc-adminblog-edit-btn"
                          title="Edit"
                        >
                          <FaEdit /> Edit
                        </button>
                        
                        <button
                          onClick={() => handleDelete(blog.id, blog.title)}
                          className="sdc-adminblog-delete-btn"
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
                Showing {filteredBlogs.length} of {blogs.length} blogs.
                {searchTerm && ' (Filtered by search)'}
                Active blogs will appear on the public website.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}