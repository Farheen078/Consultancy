// src/components/Admin/AdminServices.jsx - COMPLETE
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
import './AdminServices.css';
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
  FaCogs,
  FaUserCheck,
  FaFileAlt,
  FaGraduationCap,
  FaPassport,
  FaGlobe,
  FaListOl,
  FaLink,
  FaExternalLinkAlt,
  FaHome,
  FaSitemap
} from 'react-icons/fa';

export default function AdminServices() {
  // State management
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [iconFile, setIconFile] = useState(null);
  const [iconPreview, setIconPreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('homepage'); // 'homepage' or 'detailed'
  
  // Form data
  const [formData, setFormData] = useState({
    // Basic Information
    title: '',
    subtitle: '',
    shortDescription: '',
    detailedDescription: '',
    type: 'homepage', // 'homepage' or 'detailed'
    category: 'General Services',
    
    // Icon/Image
    iconName: 'FaUserCheck', // Default icon
    customIcon: '',
    iconColor: '#1a0c31',
    
    // Display Settings
    displayOrder: 1,
    showOnHomepage: true,
    hasDetailPage: false,
    slug: '',
    routePath: '',
    
    // Features/Bullet Points
    features: [''],
    
    // SEO & Meta
    metaTitle: '',
    metaDescription: '',
    keywords: '',
    
    // Status
    active: true,
    featured: false
  });

  // Available icon options
  const iconOptions = [
    { value: 'FaUserCheck', label: 'Student Screening', icon: '👤' },
    { value: 'FaFileAlt', label: 'Documentation', icon: '📄' },
    { value: 'FaGraduationCap', label: 'Career Counseling', icon: '🎓' },
    { value: 'FaPassport', label: 'Admission Assistance', icon: '🛂' },
    { value: 'FaGlobe', label: 'Study Abroad', icon: '🌍' },
    { value: 'FaListOl', label: 'Test Preparation', icon: '📚' },
    { value: 'FaSitemap', label: 'Visa Processing', icon: '📋' },
    { value: 'FaLink', label: 'Other Services', icon: '🔗' }
  ];

  // Service categories
  const serviceCategories = [
    'General Services',
    'Admission Services',
    'Documentation Services',
    'Visa Services',
    'Test Preparation',
    'Career Services',
    'Post-Arrival Services',
    'Financial Services'
  ];

  // Service types
  const serviceTypes = [
    { value: 'homepage', label: 'Homepage Service Card' },
    { value: 'detailed', label: 'Detailed Service Page' }
  ];

  // Fetch all services from Firestore
  const fetchServices = async () => {
    setLoading(true);
    try {
      const servicesRef = collection(db, 'services');
      const q = query(servicesRef, orderBy('displayOrder', 'asc'));
      const querySnapshot = await getDocs(q);
      
      const servicesList = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        servicesList.push({
          id: doc.id,
          ...data,
          // Convert Firestore timestamp to Date if exists
          updatedAt: data.updatedAt?.toDate?.() || new Date()
        });
      });
      
      setServices(servicesList);
      setFilteredServices(servicesList);
      console.log('✅ Loaded', servicesList.length, 'services from Firestore');
    } catch (error) {
      console.error('❌ Error fetching services:', error);
      alert('Failed to load services: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load services on component mount
  useEffect(() => {
    fetchServices();
  }, []);

  // Filter services based on search term and active tab
  useEffect(() => {
    let filtered = services;
    
    // Filter by active tab
    if (activeTab === 'homepage') {
      filtered = filtered.filter(service => service.type === 'homepage');
    } else if (activeTab === 'detailed') {
      filtered = filtered.filter(service => service.type === 'detailed');
    }
    
    // Filter by search term
    if (searchTerm.trim()) {
      filtered = filtered.filter(service => 
        service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (service.subtitle && service.subtitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (service.category && service.category.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (service.shortDescription && service.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    setFilteredServices(filtered);
  }, [searchTerm, services, activeTab]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Auto-generate slug from title
    if (name === 'title') {
      const slug = value.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const routePath = `/services/${slug}`;
      
      setFormData(prev => ({
        ...prev,
        [name]: value,
        slug: slug,
        routePath: routePath
      }));
    } else if (name === 'type') {
      // When type changes, adjust other fields
      setFormData(prev => ({
        ...prev,
        [name]: value,
        hasDetailPage: value === 'detailed',
        showOnHomepage: value === 'homepage'
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : 
                (name === 'displayOrder' ? parseInt(value) || 1 : value)
      }));
    }
  };

  // Handle array field changes
  const handleArrayChange = (fieldName, index, value) => {
    const newArray = [...formData[fieldName]];
    newArray[index] = value;
    setFormData(prev => ({
      ...prev,
      [fieldName]: newArray
    }));
  };

  // Add new item to array
  const addArrayItem = (fieldName) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: [...prev[fieldName], '']
    }));
  };

  // Remove item from array
  const removeArrayItem = (fieldName, index) => {
    const newArray = formData[fieldName].filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      [fieldName]: newArray
    }));
  };

  // Handle icon/image selection
  const handleIconSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.match('image.*')) {
        alert('Please select an image file (JPG, PNG, etc.)');
        return;
      }
      
      // Validate file size (max 2MB for icons)
      if (file.size > 2 * 1024 * 1024) {
        alert('Icon size should be less than 2MB');
        return;
      }
      
      setIconFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setIconPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Upload icon to Firebase Storage
  const uploadIcon = async () => {
    if (!iconFile) return formData.customIcon;
    
    setUploading(true);
    try {
      // Create unique filename
      const fileName = `icon_${Date.now()}_${iconFile.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
      const storageRef = ref(storage, `services/icons/${fileName}`);
      
      console.log('📤 Uploading service icon:', fileName);
      await uploadBytes(storageRef, iconFile);
      
      const downloadURL = await getDownloadURL(storageRef);
      console.log('✅ Service icon uploaded. URL:', downloadURL);
      
      return downloadURL;
    } catch (error) {
      console.error('❌ Error uploading icon:', error);
      throw error;
    } finally {
      setUploading(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: '',
      subtitle: '',
      shortDescription: '',
      detailedDescription: '',
      type: 'homepage',
      category: 'General Services',
      iconName: 'FaUserCheck',
      customIcon: '',
      iconColor: '#1a0c31',
      displayOrder: services.filter(s => s.type === activeTab).length + 1,
      showOnHomepage: true,
      hasDetailPage: false,
      slug: '',
      routePath: '',
      features: [''],
      metaTitle: '',
      metaDescription: '',
      keywords: '',
      active: true,
      featured: false
    });
    setIconFile(null);
    setIconPreview('');
    setEditingId(null);
    setShowPreview(false);
  };

  // Validate form
  const validateForm = () => {
    if (!formData.title.trim()) {
      alert('Please enter service title');
      return false;
    }

    if (!formData.shortDescription.trim()) {
      alert('Please enter short description');
      return false;
    }

    if (formData.shortDescription.length < 30) {
      alert('Short description should be at least 30 characters long');
      return false;
    }

    if (formData.type === 'detailed' && !formData.detailedDescription.trim()) {
      alert('Please enter detailed description for detailed service pages');
      return false;
    }

    return true;
  };

  // Handle form submit (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      let customIconUrl = formData.customIcon;
      
      // Upload new icon if selected
      if (iconFile) {
        customIconUrl = await uploadIcon();
      }

      // Filter out empty array items
      const filteredFeatures = formData.features.filter(item => item.trim() !== '');

      const serviceData = {
        // Basic Information
        title: formData.title.trim(),
        subtitle: formData.subtitle.trim(),
        shortDescription: formData.shortDescription.trim(),
        detailedDescription: formData.detailedDescription.trim(),
        type: formData.type,
        category: formData.category.trim(),
        
        // Icon/Image
        iconName: formData.iconName,
        customIcon: customIconUrl || '',
        iconColor: formData.iconColor,
        
        // Display Settings
        displayOrder: formData.displayOrder,
        showOnHomepage: formData.showOnHomepage,
        hasDetailPage: formData.hasDetailPage,
        slug: formData.slug.trim(),
        routePath: formData.routePath.trim(),
        
        // Features/Bullet Points
        features: filteredFeatures.length > 0 ? filteredFeatures : [],
        
        // SEO & Meta
        metaTitle: formData.metaTitle.trim() || formData.title.trim(),
        metaDescription: formData.metaDescription.trim() || formData.shortDescription.trim(),
        keywords: formData.keywords.trim(),
        
        // Status
        active: formData.active,
        featured: formData.featured,
        updatedAt: Timestamp.now()
      };

      if (editingId) {
        // Update existing service in Firestore
        await updateDoc(doc(db, 'services', editingId), serviceData);
        console.log('✅ Updated service in Firestore:', editingId);
        alert('✅ Service updated successfully!');
      } else {
        // Create new service in Firestore
        serviceData.createdAt = Timestamp.now();
        const docRef = await addDoc(collection(db, 'services'), serviceData);
        console.log('✅ Added new service to Firestore. ID:', docRef.id);
        alert('✅ Service added successfully!');
      }

      resetForm();
      fetchServices(); // Refresh the list
      
    } catch (error) {
      console.error('❌ Error saving service:', error);
      alert('Failed to save service: ' + error.message);
    }
  };

  // Edit service
  const handleEdit = (service) => {
    setFormData({
      title: service.title || '',
      subtitle: service.subtitle || '',
      shortDescription: service.shortDescription || '',
      detailedDescription: service.detailedDescription || '',
      type: service.type || 'homepage',
      category: service.category || 'General Services',
      iconName: service.iconName || 'FaUserCheck',
      customIcon: service.customIcon || '',
      iconColor: service.iconColor || '#1a0c31',
      displayOrder: service.displayOrder || services.filter(s => s.type === service.type).length + 1,
      showOnHomepage: service.showOnHomepage !== false,
      hasDetailPage: service.hasDetailPage || false,
      slug: service.slug || '',
      routePath: service.routePath || '',
      features: service.features || [''],
      metaTitle: service.metaTitle || '',
      metaDescription: service.metaDescription || '',
      keywords: service.keywords || '',
      active: service.active !== false,
      featured: service.featured || false
    });
    setEditingId(service.id);
    setIconPreview(service.customIcon || '');
    setActiveTab(service.type || 'homepage');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete service
  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'services', id));
      console.log('✅ Deleted service:', id);
      alert('✅ Service deleted successfully!');
      fetchServices();
    } catch (error) {
      console.error('❌ Error deleting service:', error);
      alert('Failed to delete service: ' + error.message);
    }
  };

  // Toggle active status
  const toggleActive = async (id, currentStatus, title) => {
    try {
      await updateDoc(doc(db, 'services', id), {
        active: !currentStatus,
        updatedAt: Timestamp.now()
      });
      console.log('✅ Updated active status for:', title);
      fetchServices();
    } catch (error) {
      console.error('❌ Error updating status:', error);
      alert('Failed to update status: ' + error.message);
    }
  };

  // Toggle featured status
  const toggleFeatured = async (id, currentStatus, title) => {
    try {
      await updateDoc(doc(db, 'services', id), {
        featured: !currentStatus,
        updatedAt: Timestamp.now()
      });
      console.log('✅ Updated featured status for:', title);
      fetchServices();
    } catch (error) {
      console.error('❌ Error updating featured status:', error);
      alert('Failed to update featured status: ' + error.message);
    }
  };

  // Move service order
  const moveOrder = async (id, direction) => {
    const service = services.find(s => s.id === id);
    if (!service) return;

    const currentOrder = service.displayOrder || 999;
    let newOrder;
    
    if (direction === 'up') {
      newOrder = currentOrder - 1;
      if (newOrder < 1) return; // Can't go below 1
    } else {
      newOrder = currentOrder + 1;
    }
    
    // Find service at new order position (same type)
    const swapService = services.find(s => 
      s.displayOrder === newOrder && s.type === service.type
    );
    
    try {
      // Update both services in Firestore
      await updateDoc(doc(db, 'services', id), { 
        displayOrder: newOrder,
        updatedAt: Timestamp.now()
      });
      
      if (swapService) {
        await updateDoc(doc(db, 'services', swapService.id), { 
          displayOrder: currentOrder,
          updatedAt: Timestamp.now()
        });
      }
      
      console.log('✅ Changed order for service:', service.title);
      fetchServices();
    } catch (error) {
      console.error('❌ Error updating order:', error);
      alert('Failed to update order: ' + error.message);
    }
  };

  // Get icon display component
  const getIconDisplay = (iconName, customIcon, iconColor) => {
    if (customIcon) {
      return <img src={customIcon} alt="Service Icon" style={{ width: '24px', height: '24px' }} />;
    }
    
    // Return appropriate icon based on iconName
    switch(iconName) {
      case 'FaUserCheck': return <FaUserCheck />;
      case 'FaFileAlt': return <FaFileAlt />;
      case 'FaGraduationCap': return <FaGraduationCap />;
      case 'FaPassport': return <FaPassport />;
      case 'FaGlobe': return <FaGlobe />;
      case 'FaListOl': return <FaListOl />;
      case 'FaSitemap': return <FaSitemap />;
      case 'FaLink': return <FaLink />;
      default: return <FaCogs />;
    }
  };

  // Preview how it will look
  const renderPreview = () => {
    const iconToShow = getIconDisplay(formData.iconName, iconPreview, formData.iconColor);
    
    if (formData.type === 'homepage') {
      return (
        <div className="sdc-service-preview">
          <h3><FaEye /> Preview - Homepage Service Card:</h3>
          <div className="sdc-service-preview-grid">
            <div className="sdc-service-preview-card">
              <div 
                className="sdc-service-preview-icon"
                style={{ color: formData.iconColor }}
              >
                {iconToShow}
              </div>
              <div className="sdc-service-preview-content">
                <h4 className="sdc-service-preview-title">
                  {formData.title || 'Service Title'}
                </h4>
                <p className="sdc-service-preview-subtitle">
                  {formData.subtitle || 'Service subtitle will appear here...'}
                </p>
                <p className="sdc-service-preview-desc">
                  {formData.shortDescription || 'Service description will appear here...'}
                </p>
                
                {formData.features[0] && formData.features[0].trim() && (
                  <div className="sdc-service-preview-features">
                    <strong>Key Features:</strong>
                    <ul>
                      {formData.features.filter(f => f.trim()).map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    } else {
      return (
        <div className="sdc-service-preview">
          <h3><FaEye /> Preview - Detailed Service Page:</h3>
          <div className="sdc-service-preview-detailed">
            <div className="sdc-service-preview-detailed-header">
              <div 
                className="sdc-service-preview-detailed-icon"
                style={{ color: formData.iconColor }}
              >
                {iconToShow}
              </div>
              <div>
                <h4 className="sdc-service-preview-detailed-title">
                  {formData.title || 'Service Title'}
                </h4>
                <p className="sdc-service-preview-detailed-subtitle">
                  {formData.subtitle || 'Service subtitle'}
                </p>
              </div>
            </div>
            
            <div className="sdc-service-preview-detailed-content">
              <h5>Service Overview:</h5>
              <p>{formData.shortDescription || 'Short description...'}</p>
              
              <h5>Detailed Description:</h5>
              <p>{formData.detailedDescription || 'Detailed description will appear here...'}</p>
              
              {formData.features[0] && formData.features[0].trim() && (
                <>
                  <h5>Key Features:</h5>
                  <ul>
                    {formData.features.filter(f => f.trim()).map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="sdc-admin-services">
      {/* Header */}
      <div className="sdc-admin-services-header">
        <h1 className="sdc-admin-services-title">
          <FaCogs /> {editingId ? '✏️ Edit Service' : '➕ Add New Service'}
        </h1>
        <p className="sdc-admin-services-subtitle">
          Manage services displayed on homepage and detailed service pages.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="sdc-admin-services-tabs">
        <button 
          className={`sdc-admin-tab-btn ${activeTab === 'homepage' ? 'active' : ''}`}
          onClick={() => setActiveTab('homepage')}
        >
          <FaHome /> Homepage Services
        </button>
        <button 
          className={`sdc-admin-tab-btn ${activeTab === 'detailed' ? 'active' : ''}`}
          onClick={() => setActiveTab('detailed')}
        >
          <FaSitemap /> Detailed Services
        </button>
      </div>

      {/* Form Section */}
      <div className="sdc-admin-services-form-section">
        <form onSubmit={handleSubmit} className="sdc-admin-services-form">
          
          {/* SECTION 1: Basic Information */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              📋 Basic Information
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="title">
                  Service Title <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Career Counseling, Documentation Support, etc."
                  required
                  className="sdc-admin-input"
                />
                {formData.slug && (
                  <small className="sdc-admin-slug-preview">
                    Slug: {formData.slug} | Route: {formData.routePath}
                  </small>
                )}
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="subtitle">
                  Subtitle/Tagline
                </label>
                <input
                  type="text"
                  id="subtitle"
                  name="subtitle"
                  value={formData.subtitle}
                  onChange={handleInputChange}
                  placeholder="Professional guidance for your career"
                  className="sdc-admin-input"
                />
              </div>
            </div>

            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="type">
                  Service Type
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="sdc-admin-select"
                >
                  {serviceTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                <small>
                  {formData.type === 'homepage' ? 'Appears as card on homepage' : 'Has detailed service page'}
                </small>
              </div>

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
                  {serviceCategories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="displayOrder">
                  Display Order
                </label>
                <input
                  type="number"
                  id="displayOrder"
                  name="displayOrder"
                  value={formData.displayOrder}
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
                <small> - Appears in cards and lists</small>
              </label>
              <textarea
                id="shortDescription"
                name="shortDescription"
                value={formData.shortDescription}
                onChange={handleInputChange}
                placeholder="Brief overview of the service (appears in cards and lists)"
                required
                rows="3"
                className="sdc-admin-textarea"
                maxLength="200"
              />
              <small>{formData.shortDescription.length}/200 characters</small>
            </div>

            {formData.type === 'detailed' && (
              <div className="sdc-admin-form-group">
                <label htmlFor="detailedDescription">
                  Detailed Description <span className="required">*</span>
                  <small> - For detailed service pages</small>
                </label>
                <textarea
                  id="detailedDescription"
                  name="detailedDescription"
                  value={formData.detailedDescription}
                  onChange={handleInputChange}
                  placeholder="Complete description of the service for detailed pages..."
                  required={formData.type === 'detailed'}
                  rows="6"
                  className="sdc-admin-textarea"
                />
                <small>{formData.detailedDescription.length} characters</small>
              </div>
            )}
          </div>

          {/* SECTION 3: Icon/Visual */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              🎨 Icon & Visual
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="iconName">
                  Select Icon
                </label>
                <select
                  id="iconName"
                  name="iconName"
                  value={formData.iconName}
                  onChange={handleInputChange}
                  className="sdc-admin-select"
                >
                  {iconOptions.map(icon => (
                    <option key={icon.value} value={icon.value}>
                      {icon.icon} {icon.label}
                    </option>
                  ))}
                </select>
                <small>Choose a default icon or upload custom</small>
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="iconColor">
                  Icon Color
                </label>
                <div className="sdc-admin-color-picker">
                  <input
                    type="color"
                    id="iconColor"
                    name="iconColor"
                    value={formData.iconColor}
                    onChange={handleInputChange}
                    className="sdc-admin-color-input"
                  />
                  <span className="sdc-admin-color-value">{formData.iconColor}</span>
                </div>
              </div>
            </div>

            {/* Custom Icon Upload */}
            <div className="sdc-admin-form-group">
              <label htmlFor="customIcon">
                Custom Icon Upload (Optional)
                <small> - Recommended: 64x64px PNG, max 2MB</small>
              </label>
              
              <div className="sdc-admin-icon-upload-container">
                {/* Icon Preview */}
                {(iconPreview || formData.customIcon) && (
                  <div className="sdc-admin-icon-preview">
                    <img 
                      src={iconPreview || formData.customIcon} 
                      alt="Icon Preview" 
                    />
                    <button
                      type="button"
                      className="sdc-admin-remove-icon"
                      onClick={() => {
                        setIconPreview('');
                        setIconFile(null);
                        setFormData({...formData, customIcon: ''});
                      }}
                      title="Remove icon"
                    >
                      <FaTimes />
                    </button>
                  </div>
                )}

                {/* Upload Button */}
                <div className="sdc-admin-upload-area">
                  <input
                    type="file"
                    id="icon-upload"
                    accept="image/*"
                    onChange={handleIconSelect}
                    className="sdc-admin-file-input"
                  />
                  <label htmlFor="icon-upload" className="sdc-admin-upload-label">
                    <FaUpload className="sdc-admin-upload-icon" />
                    <span>
                      {iconFile ? 'Change Custom Icon' : 'Upload Custom Icon'}
                    </span>
                    <small>Click to select image file</small>
                  </label>
                  
                  {iconFile && (
                    <div className="sdc-admin-file-info">
                      <span className="sdc-admin-file-name">{iconFile.name}</span>
                      <span className="sdc-admin-file-size">
                        {(iconFile.size / 1024).toFixed(1)} KB
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: Features/Bullet Points */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              ✅ Key Features / Bullet Points
            </h3>
            
            <div className="sdc-admin-form-group">
              <label>
                Service Features
                <small> - Key points that highlight this service</small>
              </label>
              {formData.features.map((feature, index) => (
                <div key={index} className="sdc-admin-array-item">
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => handleArrayChange('features', index, e.target.value)}
                    placeholder="Professional guidance from experts"
                    className="sdc-admin-input"
                  />
                  {formData.features.length > 1 && (
                    <button
                      type="button"
                      className="sdc-admin-remove-array-item"
                      onClick={() => removeArrayItem('features', index)}
                      title="Remove"
                    >
                      <FaTimes />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="sdc-admin-add-array-item"
                onClick={() => addArrayItem('features')}
              >
                + Add Another Feature
              </button>
            </div>
          </div>

          {/* SECTION 5: Display Settings */}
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
                <label className="sdc-admin-checkbox-label">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleInputChange}
                    className="sdc-admin-checkbox"
                  />
                  <span className="sdc-admin-checkbox-text">Featured (Highlight this service)</span>
                </label>
              </div>

              {formData.type === 'homepage' && (
                <div className="sdc-admin-form-group">
                  <label className="sdc-admin-checkbox-label">
                    <input
                      type="checkbox"
                      name="showOnHomepage"
                      checked={formData.showOnHomepage}
                      onChange={handleInputChange}
                      className="sdc-admin-checkbox"
                    />
                    <span className="sdc-admin-checkbox-text">Show on Homepage</span>
                  </label>
                </div>
              )}

              {formData.type === 'detailed' && (
                <div className="sdc-admin-form-group">
                  <label className="sdc-admin-checkbox-label">
                    <input
                      type="checkbox"
                      name="hasDetailPage"
                      checked={formData.hasDetailPage}
                      onChange={handleInputChange}
                      className="sdc-admin-checkbox"
                    />
                    <span className="sdc-admin-checkbox-text">Has Detail Page</span>
                  </label>
                </div>
              )}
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

          {/* SECTION 6: SEO & Meta */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              🔍 SEO & Meta Information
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
                placeholder="Career Counseling Services | SDC Education Consultancy"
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
                placeholder="Professional career counseling services for students. Get expert guidance for study abroad and career planning."
                rows="2"
                className="sdc-admin-textarea"
              />
              <small>Description for search results (150-160 characters)</small>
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
                placeholder="career counseling, study abroad, education consultancy"
                className="sdc-admin-input"
              />
              <small>Comma separated keywords for SEO</small>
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
                <>Update Service <FaCheck /></>
              ) : (
                <>Add Service <FaPlus /></>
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

      {/* Services List */}
      <div className="sdc-admin-services-list-section">
        <div className="sdc-admin-list-header">
          <h2>
            <FaCogs /> {activeTab === 'homepage' ? 'Homepage Services' : 'Detailed Services'} 
            ({filteredServices.length})
            <small> - All data fetched from Firebase Firestore</small>
          </h2>
          <div className="sdc-admin-list-actions">
            <div className="sdc-admin-search-container">
              <FaSearch className="sdc-admin-search-icon" />
              <input
                type="text"
                placeholder={`Search ${activeTab} services...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="sdc-admin-search-input"
              />
            </div>
            <button 
              className="sdc-admin-refresh-btn"
              onClick={fetchServices}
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
            <p>Loading services from Firebase...</p>
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="sdc-admin-empty-state">
            <p>📭 {searchTerm ? `No ${activeTab} services found matching your search.` : `No ${activeTab} services found. Add your first service above!`}</p>
          </div>
        ) : (
          <div className="sdc-admin-services-table-container">
            <table className="sdc-admin-services-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Icon</th>
                  <th>Service Details</th>
                  <th>Category & Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredServices.map((service) => (
                  <tr key={service.id} className={!service.active ? 'inactive' : ''}>
                    <td className="sdc-admin-order-cell">
                      <div className="sdc-admin-order-controls">
                        <button
                          onClick={() => moveOrder(service.id, 'up')}
                          disabled={service.displayOrder === 1}
                          className="sdc-admin-order-btn"
                          title="Move up"
                        >
                          <FaArrowUp />
                        </button>
                        <span className="sdc-admin-order-number">{service.displayOrder || 'N/A'}</span>
                        <button
                          onClick={() => moveOrder(service.id, 'down')}
                          disabled={service.displayOrder === services.length}
                          className="sdc-admin-order-btn"
                          title="Move down"
                        >
                          <FaArrowDown />
                        </button>
                      </div>
                    </td>
                    
                    <td className="sdc-admin-icon-cell">
                      <div 
                        className="sdc-admin-service-icon"
                        style={{ color: service.iconColor || '#1a0c31' }}
                      >
                        {getIconDisplay(service.iconName, service.customIcon, service.iconColor)}
                      </div>
                      {service.featured && (
                        <span className="sdc-admin-featured-badge" title="Featured">⭐</span>
                      )}
                    </td>
                    
                    <td className="sdc-admin-info-cell">
                      <div className="sdc-admin-service-name">
                        <strong>{service.title}</strong>
                        {service.hasDetailPage && (
                          <span className="sdc-admin-has-detail" title="Has detail page">📄</span>
                        )}
                      </div>
                      <small className="sdc-admin-service-subtitle">
                        {service.subtitle}
                      </small>
                      <small className="sdc-admin-service-desc">
                        {service.shortDescription?.substring(0, 80)}{service.shortDescription?.length > 80 ? '...' : ''}
                      </small>
                      <br />
                      <small className="sdc-admin-date">
                        Updated: {service.updatedAt?.toLocaleDateString() || 'N/A'}
                      </small>
                    </td>
                    
                    <td className="sdc-admin-category-cell">
                      <div className="sdc-admin-category-tag">
                        {service.category || 'General Services'}
                      </div>
                      <div className="sdc-admin-type-tag">
                        {service.type === 'homepage' ? '🏠 Homepage' : '📋 Detailed'}
                      </div>
                      {service.routePath && (
                        <small className="sdc-admin-route-path">
                          <FaExternalLinkAlt /> {service.routePath}
                        </small>
                      )}
                    </td>
                    
                    <td className="sdc-admin-status-cell">
                      <div className="sdc-admin-status-controls">
                        <button
                          onClick={() => toggleActive(service.id, service.active, service.title)}
                          className={`sdc-admin-status-btn ${service.active ? 'active' : 'inactive'}`}
                          title={service.active ? 'Deactivate' : 'Activate'}
                        >
                          {service.active ? '✅ Active' : '❌ Hidden'}
                        </button>
                        
                        <button
                          onClick={() => toggleFeatured(service.id, service.featured, service.title)}
                          className={`sdc-admin-featured-btn ${service.featured ? 'featured' : 'not-featured'}`}
                          title={service.featured ? 'Unfeature' : 'Make Featured'}
                        >
                          {service.featured ? '⭐ Featured' : '☆ Feature'}
                        </button>
                      </div>
                    </td>
                    
                    <td className="sdc-admin-actions-cell">
                      <div className="sdc-admin-action-buttons">
                        <button
                          onClick={() => handleEdit(service)}
                          className="sdc-adminservice-edit-btn"
                          title="Edit"
                        >
                          <FaEdit /> Edit
                        </button>
                        
                        <button
                          onClick={() => handleDelete(service.id, service.title)}
                          className="sdc-adminservice-delete-btn"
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
                Showing {filteredServices.length} of {services.filter(s => s.type === activeTab).length} {activeTab} services.
                {searchTerm && ' (Filtered by search)'}
                Active services will appear on the website.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}