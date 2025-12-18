// src/components/Admin/AdminCountries.jsx - COMPLETE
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
import './AdminCountries.css';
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
  FaGlobe,
  FaUniversity,
  FaDollarSign,
  FaGraduationCap,
  FaHome,
  FaMapMarker,
  FaUsers,
  FaLanguage
} from 'react-icons/fa';

export default function AdminCountries() {
  // State management
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form data with ALL required fields
  const [formData, setFormData] = useState({
    // Basic Information
    name: '',
    slug: '',
    flagEmoji: '🇮🇳',
    capital: '',
    population: '',
    currency: '',
    officialLanguage: '',
    timeZone: '',
    
    // Description
    shortDescription: '',
    longDescription: '',
    
    // Education Information
    educationSystem: '',
    academicYear: '',
    gradingSystem: '',
    popularUniversities: [''],
    popularCourses: [''],
    
    // Cost Information
    averageTuitionFee: '',
    costOfLiving: '',
    accommodationCost: '',
    healthInsuranceCost: '',
    
    // Requirements
    visaRequirements: '',
    languageRequirements: '',
    academicRequirements: '',
    financialRequirements: '',
    
    // Work & Stay
    workOpportunities: '',
    partTimeWork: '',
    postStudyWorkVisa: '',
    permanentResidency: '',
    
    // Lifestyle
    climate: '',
    culture: '',
    safety: '',
    transportation: '',
    
    // Additional Info
    funFacts: [''],
    whyChoose: [''],
    tipsForStudents: '',
    
    // Media
    image: '',
    videoUrl: '',
    
    // SEO & Display
    metaTitle: '',
    metaDescription: '',
    keywords: '',
    order: 1,
    active: true
  });

  // Fetch all countries from Firestore
  const fetchCountries = async () => {
    setLoading(true);
    try {
      const countriesRef = collection(db, 'countries');
      const q = query(countriesRef, orderBy('order', 'asc'));
      const querySnapshot = await getDocs(q);
      
      const countriesList = [];
      querySnapshot.forEach((doc) => {
        countriesList.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      setCountries(countriesList);
      setFilteredCountries(countriesList);
      console.log('✅ Loaded', countriesList.length, 'countries from Firestore');
    } catch (error) {
      console.error('❌ Error fetching countries:', error);
      alert('Failed to load countries: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load countries on component mount
  useEffect(() => {
    fetchCountries();
  }, []);

  // Filter countries based on search term
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredCountries(countries);
      return;
    }

    const filtered = countries.filter(country => 
      country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (country.shortDescription && country.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (country.capital && country.capital.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    
    setFilteredCountries(filtered);
  }, [searchTerm, countries]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Auto-generate slug from name
    if (name === 'name') {
      const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      setFormData(prev => ({
        ...prev,
        [name]: value,
        slug: slug
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : 
                (name === 'order' ? parseInt(value) || 1 : value)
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
      const storageRef = ref(storage, `countries/${fileName}`);
      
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
      slug: '',
      flagEmoji: '🇮🇳',
      capital: '',
      population: '',
      currency: '',
      officialLanguage: '',
      timeZone: '',
      shortDescription: '',
      longDescription: '',
      educationSystem: '',
      academicYear: '',
      gradingSystem: '',
      popularUniversities: [''],
      popularCourses: [''],
      averageTuitionFee: '',
      costOfLiving: '',
      accommodationCost: '',
      healthInsuranceCost: '',
      visaRequirements: '',
      languageRequirements: '',
      academicRequirements: '',
      financialRequirements: '',
      workOpportunities: '',
      partTimeWork: '',
      postStudyWorkVisa: '',
      permanentResidency: '',
      climate: '',
      culture: '',
      safety: '',
      transportation: '',
      funFacts: [''],
      whyChoose: [''],
      tipsForStudents: '',
      image: '',
      videoUrl: '',
      metaTitle: '',
      metaDescription: '',
      keywords: '',
      order: countries.length + 1,
      active: true
    });
    setImageFile(null);
    setImagePreview('');
    setEditingId(null);
    setShowPreview(false);
  };

  // Validate form
  const validateForm = () => {
    if (!formData.name.trim()) {
      alert('Please enter country name');
      return false;
    }

    if (!formData.shortDescription.trim()) {
      alert('Please enter short description');
      return false;
    }

    if (!formData.longDescription.trim()) {
      alert('Please enter detailed description');
      return false;
    }

    if (formData.shortDescription.length < 50) {
      alert('Short description should be at least 50 characters long');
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

      // Filter out empty array items
      const filteredUniversities = formData.popularUniversities.filter(item => item.trim() !== '');
      const filteredCourses = formData.popularCourses.filter(item => item.trim() !== '');
      const filteredFacts = formData.funFacts.filter(item => item.trim() !== '');
      const filteredWhyChoose = formData.whyChoose.filter(item => item.trim() !== '');

      const countryData = {
        // Basic Information
        name: formData.name.trim(),
        slug: formData.slug.trim(),
        flagEmoji: formData.flagEmoji || '🇮🇳',
        capital: formData.capital.trim(),
        population: formData.population.trim(),
        currency: formData.currency.trim(),
        officialLanguage: formData.officialLanguage.trim(),
        timeZone: formData.timeZone.trim(),
        
        // Description
        shortDescription: formData.shortDescription.trim(),
        longDescription: formData.longDescription.trim(),
        
        // Education Information
        educationSystem: formData.educationSystem.trim(),
        academicYear: formData.academicYear.trim(),
        gradingSystem: formData.gradingSystem.trim(),
        popularUniversities: filteredUniversities.length > 0 ? filteredUniversities : [],
        popularCourses: filteredCourses.length > 0 ? filteredCourses : [],
        
        // Cost Information
        averageTuitionFee: formData.averageTuitionFee.trim(),
        costOfLiving: formData.costOfLiving.trim(),
        accommodationCost: formData.accommodationCost.trim(),
        healthInsuranceCost: formData.healthInsuranceCost.trim(),
        
        // Requirements
        visaRequirements: formData.visaRequirements.trim(),
        languageRequirements: formData.languageRequirements.trim(),
        academicRequirements: formData.academicRequirements.trim(),
        financialRequirements: formData.financialRequirements.trim(),
        
        // Work & Stay
        workOpportunities: formData.workOpportunities.trim(),
        partTimeWork: formData.partTimeWork.trim(),
        postStudyWorkVisa: formData.postStudyWorkVisa.trim(),
        permanentResidency: formData.permanentResidency.trim(),
        
        // Lifestyle
        climate: formData.climate.trim(),
        culture: formData.culture.trim(),
        safety: formData.safety.trim(),
        transportation: formData.transportation.trim(),
        
        // Additional Info
        funFacts: filteredFacts.length > 0 ? filteredFacts : [],
        whyChoose: filteredWhyChoose.length > 0 ? filteredWhyChoose : [],
        tipsForStudents: formData.tipsForStudents.trim(),
        
        // Media
        image: imageUrl || '',
        videoUrl: formData.videoUrl.trim(),
        
        // SEO & Display
        metaTitle: formData.metaTitle.trim() || formData.name.trim(),
        metaDescription: formData.metaDescription.trim() || formData.shortDescription.trim(),
        keywords: formData.keywords.trim(),
        order: formData.order,
        active: formData.active,
        updatedAt: new Date()
      };

      if (editingId) {
        // Update existing country in Firestore
        await updateDoc(doc(db, 'countries', editingId), countryData);
        console.log('✅ Updated country in Firestore:', editingId);
        alert('✅ Country updated successfully!');
      } else {
        // Create new country in Firestore
        countryData.createdAt = new Date();
        const docRef = await addDoc(collection(db, 'countries'), countryData);
        console.log('✅ Added new country to Firestore. ID:', docRef.id);
        alert('✅ Country added successfully!');
      }

      resetForm();
      fetchCountries(); // Refresh the list
      
    } catch (error) {
      console.error('❌ Error saving country:', error);
      alert('Failed to save country: ' + error.message);
    }
  };

  // Edit country
  const handleEdit = (country) => {
    setFormData({
      name: country.name || '',
      slug: country.slug || '',
      flagEmoji: country.flagEmoji || '🇮🇳',
      capital: country.capital || '',
      population: country.population || '',
      currency: country.currency || '',
      officialLanguage: country.officialLanguage || '',
      timeZone: country.timeZone || '',
      shortDescription: country.shortDescription || '',
      longDescription: country.longDescription || '',
      educationSystem: country.educationSystem || '',
      academicYear: country.academicYear || '',
      gradingSystem: country.gradingSystem || '',
      popularUniversities: country.popularUniversities || [''],
      popularCourses: country.popularCourses || [''],
      averageTuitionFee: country.averageTuitionFee || '',
      costOfLiving: country.costOfLiving || '',
      accommodationCost: country.accommodationCost || '',
      healthInsuranceCost: country.healthInsuranceCost || '',
      visaRequirements: country.visaRequirements || '',
      languageRequirements: country.languageRequirements || '',
      academicRequirements: country.academicRequirements || '',
      financialRequirements: country.financialRequirements || '',
      workOpportunities: country.workOpportunities || '',
      partTimeWork: country.partTimeWork || '',
      postStudyWorkVisa: country.postStudyWorkVisa || '',
      permanentResidency: country.permanentResidency || '',
      climate: country.climate || '',
      culture: country.culture || '',
      safety: country.safety || '',
      transportation: country.transportation || '',
      funFacts: country.funFacts || [''],
      whyChoose: country.whyChoose || [''],
      tipsForStudents: country.tipsForStudents || '',
      image: country.image || '',
      videoUrl: country.videoUrl || '',
      metaTitle: country.metaTitle || '',
      metaDescription: country.metaDescription || '',
      keywords: country.keywords || '',
      order: country.order || countries.length + 1,
      active: country.active !== false
    });
    setEditingId(country.id);
    setImagePreview(country.image || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete country
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'countries', id));
      console.log('✅ Deleted country:', id);
      alert('✅ Country deleted successfully!');
      fetchCountries();
    } catch (error) {
      console.error('❌ Error deleting country:', error);
      alert('Failed to delete country: ' + error.message);
    }
  };

  // Toggle active status
  const toggleActive = async (id, currentStatus, name) => {
    try {
      await updateDoc(doc(db, 'countries', id), {
        active: !currentStatus,
        updatedAt: new Date()
      });
      console.log('✅ Updated active status for:', name);
      fetchCountries();
    } catch (error) {
      console.error('❌ Error updating status:', error);
      alert('Failed to update status: ' + error.message);
    }
  };

  // Move country order
  const moveOrder = async (id, direction) => {
    const country = countries.find(c => c.id === id);
    if (!country) return;

    const currentOrder = country.order;
    let newOrder;
    
    if (direction === 'up') {
      newOrder = currentOrder - 1;
      if (newOrder < 1) return; // Can't go below 1
    } else {
      newOrder = currentOrder + 1;
      if (newOrder > countries.length) return; // Can't go above max
    }
    
    // Find country at new order position
    const swapCountry = countries.find(c => c.order === newOrder);
    
    try {
      // Update both countries in Firestore
      await updateDoc(doc(db, 'countries', id), { 
        order: newOrder,
        updatedAt: new Date()
      });
      
      if (swapCountry) {
        await updateDoc(doc(db, 'countries', swapCountry.id), { 
          order: currentOrder,
          updatedAt: new Date()
        });
      }
      
      console.log('✅ Changed order for country:', country.name);
      fetchCountries();
    } catch (error) {
      console.error('❌ Error updating order:', error);
      alert('Failed to update order: ' + error.message);
    }
  };

  // Preview how it will look on frontend
  const renderPreview = () => {
    return (
      <div className="sdc-country-preview">
        <h3><FaEye /> Preview - How it will appear on website:</h3>
        <div className="sdc-country-preview-card">
          <div className="sdc-country-preview-header">
            <div className="sdc-country-preview-flag">
              {formData.flagEmoji}
            </div>
            <div>
              <h4>{formData.name || 'Country Name'}</h4>
              <p className="sdc-country-preview-short">
                {formData.shortDescription || 'Short description will appear here...'}
              </p>
            </div>
          </div>
          
          {imagePreview && (
            <div className="sdc-country-preview-image">
              <img src={imagePreview} alt="Country Preview" />
            </div>
          )}
          
          <div className="sdc-country-preview-details">
            <div className="sdc-country-preview-detail">
              <FaMapMarker /> <strong>Capital:</strong> {formData.capital || 'Not specified'}
            </div>
            <div className="sdc-country-preview-detail">
              <FaUsers /> <strong>Population:</strong> {formData.population || 'Not specified'}
            </div>
            <div className="sdc-country-preview-detail">
              <FaLanguage /> <strong>Language:</strong> {formData.officialLanguage || 'Not specified'}
            </div>
            <div className="sdc-country-preview-detail">
              <FaDollarSign /> <strong>Currency:</strong> {formData.currency || 'Not specified'}
            </div>
          </div>
          
          <div className="sdc-country-preview-section">
            <h5>Education System:</h5>
            <p>{formData.educationSystem || 'Education system information will appear here...'}</p>
          </div>
          
          <div className="sdc-country-preview-section">
            <h5>Average Tuition Fee:</h5>
            <p className="sdc-country-preview-fee">
              {formData.averageTuitionFee || 'Fee information will appear here...'}
            </p>
          </div>
          
          {formData.popularCourses && formData.popularCourses[0] && (
            <div className="sdc-country-preview-section">
              <h5>Popular Courses:</h5>
              <div className="sdc-country-preview-courses">
                {formData.popularCourses.filter(c => c.trim() !== '').slice(0, 3).map((course, idx) => (
                  <span key={idx} className="sdc-country-preview-course">{course}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="sdc-admin-countries">
      {/* Header */}
      <div className="sdc-admin-countries-header">
        <h1 className="sdc-admin-countries-title">
          <FaGlobe /> {editingId ? '✏️ Edit Country' : '➕ Add New Country'}
        </h1>
        <p className="sdc-admin-countries-subtitle">
          Manage study abroad countries information. All data syncs with Firebase Firestore.
        </p>
      </div>

      {/* Form Section - All fields organized */}
      <div className="sdc-admin-countries-form-section">
        <form onSubmit={handleSubmit} className="sdc-admin-countries-form">
          
          {/* SECTION 1: Basic Information */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaHome /> Basic Information
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="name">
                  Country Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="United Kingdom"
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
                <label htmlFor="flagEmoji">
                  Flag Emoji
                </label>
                <input
                  type="text"
                  id="flagEmoji"
                  name="flagEmoji"
                  value={formData.flagEmoji}
                  onChange={handleInputChange}
                  placeholder="🇬🇧 🇺🇸 🇨🇦 🇦🇺 🇩🇪 🇯🇵"
                  className="sdc-admin-input"
                />
                <small>Use flag emoji for visual appeal</small>
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="capital">
                  Capital City
                </label>
                <input
                  type="text"
                  id="capital"
                  name="capital"
                  value={formData.capital}
                  onChange={handleInputChange}
                  placeholder="London"
                  className="sdc-admin-input"
                />
              </div>
            </div>

            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="population">
                  Population
                </label>
                <input
                  type="text"
                  id="population"
                  name="population"
                  value={formData.population}
                  onChange={handleInputChange}
                  placeholder="67.33 million"
                  className="sdc-admin-input"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="currency">
                  Currency
                </label>
                <input
                  type="text"
                  id="currency"
                  name="currency"
                  value={formData.currency}
                  onChange={handleInputChange}
                  placeholder="British Pound (£)"
                  className="sdc-admin-input"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="officialLanguage">
                  Official Language
                </label>
                <input
                  type="text"
                  id="officialLanguage"
                  name="officialLanguage"
                  value={formData.officialLanguage}
                  onChange={handleInputChange}
                  placeholder="English"
                  className="sdc-admin-input"
                />
              </div>
            </div>

            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="timeZone">
                  Time Zone
                </label>
                <input
                  type="text"
                  id="timeZone"
                  name="timeZone"
                  value={formData.timeZone}
                  onChange={handleInputChange}
                  placeholder="GMT (UTC+0)"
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
                  max={countries.length + 1}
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
                placeholder="Brief overview of the country (appears in cards, lists)"
                required
                rows="3"
                className="sdc-admin-textarea"
                maxLength="200"
              />
              <small>{formData.shortDescription.length}/200 characters (Appears in cards)</small>
            </div>

            <div className="sdc-admin-form-group">
              <label htmlFor="longDescription">
                Detailed Description <span className="required">*</span>
              </label>
              <textarea
                id="longDescription"
                name="longDescription"
                value={formData.longDescription}
                onChange={handleInputChange}
                placeholder="Complete description of the country, education system, benefits for students..."
                required
                rows="6"
                className="sdc-admin-textarea"
                maxLength="2000"
              />
              <small>{formData.longDescription.length}/2000 characters (Appears on country page)</small>
            </div>
          </div>

          {/* SECTION 3: Education Information */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaUniversity /> Education Information
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="educationSystem">
                  Education System
                </label>
                <textarea
                  id="educationSystem"
                  name="educationSystem"
                  value={formData.educationSystem}
                  onChange={handleInputChange}
                  placeholder="Overview of the education system, duration of courses..."
                  rows="3"
                  className="sdc-admin-textarea"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="academicYear">
                  Academic Year Structure
                </label>
                <input
                  type="text"
                  id="academicYear"
                  name="academicYear"
                  value={formData.academicYear}
                  onChange={handleInputChange}
                  placeholder="September-June, Semesters/Trimesters"
                  className="sdc-admin-input"
                />
              </div>
            </div>

            <div className="sdc-admin-form-group">
              <label htmlFor="gradingSystem">
                Grading System
              </label>
              <input
                type="text"
                id="gradingSystem"
                name="gradingSystem"
                value={formData.gradingSystem}
                onChange={handleInputChange}
                placeholder="Letter grades (A-F), Percentage, GPA (0-4)"
                className="sdc-admin-input"
              />
            </div>

            {/* Popular Universities Array */}
            <div className="sdc-admin-form-group">
              <label>
                <FaUniversity /> Popular Universities
              </label>
              {formData.popularUniversities.map((university, index) => (
                <div key={index} className="sdc-admin-array-item">
                  <input
                    type="text"
                    value={university}
                    onChange={(e) => handleArrayChange('popularUniversities', index, e.target.value)}
                    placeholder="University of Oxford, Harvard University, etc."
                    className="sdc-admin-input"
                  />
                  {formData.popularUniversities.length > 1 && (
                    <button
                      type="button"
                      className="sdc-admin-remove-array-item"
                      onClick={() => removeArrayItem('popularUniversities', index)}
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
                onClick={() => addArrayItem('popularUniversities')}
              >
                + Add Another University
              </button>
            </div>

            {/* Popular Courses Array */}
            <div className="sdc-admin-form-group">
              <label>
                <FaGraduationCap /> Popular Courses
              </label>
              {formData.popularCourses.map((course, index) => (
                <div key={index} className="sdc-admin-array-item">
                  <input
                    type="text"
                    value={course}
                    onChange={(e) => handleArrayChange('popularCourses', index, e.target.value)}
                    placeholder="Computer Science, MBA, Engineering, Medicine"
                    className="sdc-admin-input"
                  />
                  {formData.popularCourses.length > 1 && (
                    <button
                      type="button"
                      className="sdc-admin-remove-array-item"
                      onClick={() => removeArrayItem('popularCourses', index)}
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
                onClick={() => addArrayItem('popularCourses')}
              >
                + Add Another Course
              </button>
            </div>
          </div>

          {/* SECTION 4: Cost Information */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              <FaDollarSign /> Cost Information
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="averageTuitionFee">
                  Average Tuition Fee (per year)
                </label>
                <input
                  type="text"
                  id="averageTuitionFee"
                  name="averageTuitionFee"
                  value={formData.averageTuitionFee}
                  onChange={handleInputChange}
                  placeholder="$15,000 - $25,000"
                  className="sdc-admin-input"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="costOfLiving">
                  Cost of Living (per month)
                </label>
                <input
                  type="text"
                  id="costOfLiving"
                  name="costOfLiving"
                  value={formData.costOfLiving}
                  onChange={handleInputChange}
                  placeholder="$800 - $1,200"
                  className="sdc-admin-input"
                />
              </div>
            </div>

            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="accommodationCost">
                  Accommodation Cost
                </label>
                <input
                  type="text"
                  id="accommodationCost"
                  name="accommodationCost"
                  value={formData.accommodationCost}
                  onChange={handleInputChange}
                  placeholder="$400 - $800/month"
                  className="sdc-admin-input"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="healthInsuranceCost">
                  Health Insurance Cost
                </label>
                <input
                  type="text"
                  id="healthInsuranceCost"
                  name="healthInsuranceCost"
                  value={formData.healthInsuranceCost}
                  onChange={handleInputChange}
                  placeholder="$50 - $100/month"
                  className="sdc-admin-input"
                />
              </div>
            </div>
          </div>

          {/* SECTION 5: Requirements */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              📋 Requirements
            </h3>
            
            <div className="sdc-admin-form-group">
              <label htmlFor="visaRequirements">
                Visa Requirements
              </label>
              <textarea
                id="visaRequirements"
                name="visaRequirements"
                value={formData.visaRequirements}
                onChange={handleInputChange}
                placeholder="Student visa requirements, documents needed, processing time..."
                rows="3"
                className="sdc-admin-textarea"
              />
            </div>

            <div className="sdc-admin-form-group">
              <label htmlFor="languageRequirements">
                Language Requirements
              </label>
              <textarea
                id="languageRequirements"
                name="languageRequirements"
                value={formData.languageRequirements}
                onChange={handleInputChange}
                placeholder="IELTS, TOEFL scores, minimum requirements..."
                rows="3"
                className="sdc-admin-textarea"
              />
            </div>

            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="academicRequirements">
                  Academic Requirements
                </label>
                <textarea
                  id="academicRequirements"
                  name="academicRequirements"
                  value={formData.academicRequirements}
                  onChange={handleInputChange}
                  placeholder="Minimum grades, GPA requirements..."
                  rows="3"
                  className="sdc-admin-textarea"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="financialRequirements">
                  Financial Requirements
                </label>
                <textarea
                  id="financialRequirements"
                  name="financialRequirements"
                  value={formData.financialRequirements}
                  onChange={handleInputChange}
                  placeholder="Bank statements, proof of funds..."
                  rows="3"
                  className="sdc-admin-textarea"
                />
              </div>
            </div>
          </div>

          {/* SECTION 6: Work & Stay Opportunities */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              💼 Work & Stay Opportunities
            </h3>
            
            <div className="sdc-admin-form-group">
              <label htmlFor="workOpportunities">
                Work Opportunities During Study
              </label>
              <textarea
                id="workOpportunities"
                name="workOpportunities"
                value={formData.workOpportunities}
                onChange={handleInputChange}
                placeholder="Part-time work allowed, hours per week, types of jobs..."
                rows="3"
                className="sdc-admin-textarea"
              />
            </div>

            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="partTimeWork">
                  Part-time Work Details
                </label>
                <input
                  type="text"
                  id="partTimeWork"
                  name="partTimeWork"
                  value={formData.partTimeWork}
                  onChange={handleInputChange}
                  placeholder="20 hours/week during term"
                  className="sdc-admin-input"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="postStudyWorkVisa">
                  Post-Study Work Visa
                </label>
                <input
                  type="text"
                  id="postStudyWorkVisa"
                  name="postStudyWorkVisa"
                  value={formData.postStudyWorkVisa}
                  onChange={handleInputChange}
                  placeholder="2-3 years after graduation"
                  className="sdc-admin-input"
                />
              </div>
            </div>

            <div className="sdc-admin-form-group">
              <label htmlFor="permanentResidency">
                Permanent Residency Options
              </label>
              <textarea
                id="permanentResidency"
                name="permanentResidency"
                value={formData.permanentResidency}
                onChange={handleInputChange}
                placeholder="Pathways to PR after studies, point system..."
                rows="3"
                className="sdc-admin-textarea"
              />
            </div>
          </div>

          {/* SECTION 7: Lifestyle & Culture */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              🌍 Lifestyle & Culture
            </h3>
            
            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="climate">
                  Climate & Weather
                </label>
                <textarea
                  id="climate"
                  name="climate"
                  value={formData.climate}
                  onChange={handleInputChange}
                  placeholder="Seasonal weather, temperature ranges..."
                  rows="2"
                  className="sdc-admin-textarea"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="culture">
                  Culture & Society
                </label>
                <textarea
                  id="culture"
                  name="culture"
                  value={formData.culture}
                  onChange={handleInputChange}
                  placeholder="Cultural norms, social etiquette..."
                  rows="2"
                  className="sdc-admin-textarea"
                />
              </div>
            </div>

            <div className="sdc-admin-form-row">
              <div className="sdc-admin-form-group">
                <label htmlFor="safety">
                  Safety & Security
                </label>
                <textarea
                  id="safety"
                  name="safety"
                  value={formData.safety}
                  onChange={handleInputChange}
                  placeholder="Safety ratings, tips for students..."
                  rows="2"
                  className="sdc-admin-textarea"
                />
              </div>

              <div className="sdc-admin-form-group">
                <label htmlFor="transportation">
                  Transportation
                </label>
                <textarea
                  id="transportation"
                  name="transportation"
                  value={formData.transportation}
                  onChange={handleInputChange}
                  placeholder="Public transport, student discounts..."
                  rows="2"
                  className="sdc-admin-textarea"
                />
              </div>
            </div>
          </div>

          {/* SECTION 8: Additional Information */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              💡 Additional Information
            </h3>
            
            {/* Fun Facts Array */}
            <div className="sdc-admin-form-group">
              <label>
                🎯 Fun Facts & Interesting Information
              </label>
              {formData.funFacts.map((fact, index) => (
                <div key={index} className="sdc-admin-array-item">
                  <input
                    type="text"
                    value={fact}
                    onChange={(e) => handleArrayChange('funFacts', index, e.target.value)}
                    placeholder="Ranked #3 for education globally, etc."
                    className="sdc-admin-input"
                  />
                  {formData.funFacts.length > 1 && (
                    <button
                      type="button"
                      className="sdc-admin-remove-array-item"
                      onClick={() => removeArrayItem('funFacts', index)}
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
                onClick={() => addArrayItem('funFacts')}
              >
                + Add Another Fact
              </button>
            </div>

            {/* Why Choose Array */}
            <div className="sdc-admin-form-group">
              <label>
                ✅ Why Choose This Country?
              </label>
              {formData.whyChoose.map((reason, index) => (
                <div key={index} className="sdc-admin-array-item">
                  <input
                    type="text"
                    value={reason}
                    onChange={(e) => handleArrayChange('whyChoose', index, e.target.value)}
                    placeholder="High quality education, multicultural environment..."
                    className="sdc-admin-input"
                  />
                  {formData.whyChoose.length > 1 && (
                    <button
                      type="button"
                      className="sdc-admin-remove-array-item"
                      onClick={() => removeArrayItem('whyChoose', index)}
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
                onClick={() => addArrayItem('whyChoose')}
              >
                + Add Another Reason
              </button>
            </div>

            <div className="sdc-admin-form-group">
              <label htmlFor="tipsForStudents">
                💡 Tips for International Students
              </label>
              <textarea
                id="tipsForStudents"
                name="tipsForStudents"
                value={formData.tipsForStudents}
                onChange={handleInputChange}
                placeholder="Useful tips for students planning to study here..."
                rows="3"
                className="sdc-admin-textarea"
              />
            </div>
          </div>

          {/* SECTION 9: Media */}
          <div className="sdc-admin-form-section">
            <h3 className="sdc-admin-section-title">
              🖼️ Media
            </h3>
            
            {/* Image Upload Section */}
            <div className="sdc-admin-form-group">
              <label htmlFor="image">
                Country Banner Image (Optional)
                <small> - Recommended: 1200x400px, JPG or PNG, max 5MB</small>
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
                      {imageFile ? 'Change Image' : 'Upload Country Banner'}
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

            <div className="sdc-admin-form-group">
              <label htmlFor="videoUrl">
                Video URL (Optional)
              </label>
              <input
                type="url"
                id="videoUrl"
                name="videoUrl"
                value={formData.videoUrl}
                onChange={handleInputChange}
                placeholder="https://youtube.com/watch?v=..."
                className="sdc-admin-input"
              />
              <small>Youtube or Vimeo link about studying in this country</small>
            </div>
          </div>

          {/* SECTION 10: SEO & Display */}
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
                placeholder="Study in [Country] - Complete Guide for International Students"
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
                placeholder="Complete guide to studying in [Country]. Learn about universities, costs, requirements, and opportunities for international students."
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
                placeholder="study in [country], [country] universities, [country] student visa"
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
                <>Update Country <FaCheck /></>
              ) : (
                <>Add Country <FaPlus /></>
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

      {/* Countries List */}
      <div className="sdc-admin-countries-list-section">
        <div className="sdc-admin-list-header">
          <h2>
            <FaGlobe /> Existing Countries ({filteredCountries.length})
            <small> - All data fetched from Firebase Firestore</small>
          </h2>
          <div className="sdc-admin-list-actions">
            <div className="sdc-admin-search-container">
              <FaSearch className="sdc-admin-search-icon" />
              <input
                type="text"
                placeholder="Search countries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="sdc-admin-search-input"
              />
            </div>
            <button 
              className="sdc-admin-refresh-btn"
              onClick={fetchCountries}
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
            <p>Loading countries from Firebase...</p>
          </div>
        ) : filteredCountries.length === 0 ? (
          <div className="sdc-admin-empty-state">
            <p>📭 {searchTerm ? 'No countries found matching your search.' : 'No countries found in Firestore. Add your first country above!'}</p>
          </div>
        ) : (
          <div className="sdc-admin-countries-table-container">
            <table className="sdc-admin-countries-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Flag</th>
                  <th>Country</th>
                  <th>Capital</th>
                  <th>Popular Courses</th>
                  <th>Tuition Fee</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCountries.map((country) => (
                  <tr key={country.id} className={!country.active ? 'inactive' : ''}>
                    <td className="sdc-admin-order-cell">
                      <div className="sdc-admin-order-controls">
                        <button
                          onClick={() => moveOrder(country.id, 'up')}
                          disabled={country.order === 1}
                          className="sdc-admin-order-btn"
                          title="Move up"
                        >
                          <FaArrowUp />
                        </button>
                        <span className="sdc-admin-order-number">{country.order}</span>
                        <button
                          onClick={() => moveOrder(country.id, 'down')}
                          disabled={country.order === countries.length}
                          className="sdc-admin-order-btn"
                          title="Move down"
                        >
                          <FaArrowDown />
                        </button>
                      </div>
                    </td>
                    
                    <td className="sdc-admin-flag-cell">
                      <span className="sdc-admin-flag-emoji" role="img" aria-label={country.name}>
                        {country.flagEmoji || '🇺🇳'}
                      </span>
                    </td>
                    
                    <td className="sdc-admin-info-cell">
                      <div className="sdc-admin-country-name">
                        <strong>{country.name}</strong>
                        {country.image && (
                          <span className="sdc-admin-has-image" title="Has banner image">🖼️</span>
                        )}
                      </div>
                      <small className="sdc-admin-country-desc">
                        {country.shortDescription?.substring(0, 60)}{country.shortDescription?.length > 60 ? '...' : ''}
                      </small>
                      <br />
                      <small className="sdc-admin-date">
                        Updated: {country.updatedAt?.toDate?.().toLocaleDateString() || 'N/A'}
                      </small>
                    </td>
                    
                    <td className="sdc-admin-capital-cell">
                      <strong>{country.capital || 'N/A'}</strong>
                    </td>
                    
                    <td className="sdc-admin-courses-cell">
                      <div className="sdc-admin-courses-list">
                        {country.popularCourses && country.popularCourses.slice(0, 2).map((course, idx) => (
                          <span key={idx} className="sdc-admin-course-tag">
                            {course}
                          </span>
                        ))}
                        {country.popularCourses && country.popularCourses.length > 2 && (
                          <span className="sdc-admin-more-tag">
                            +{country.popularCourses.length - 2} more
                          </span>
                        )}
                      </div>
                    </td>
                    
                    <td className="sdc-admin-fee-cell">
                      <div className="sdc-admin-fee-amount">
                        {country.averageTuitionFee || 'Contact for details'}
                      </div>
                    </td>
                    
                    <td className="sdc-admin-status-cell">
                      <button
                        onClick={() => toggleActive(country.id, country.active, country.name)}
                        className={`sdc-admin-status-btn ${country.active ? 'active' : 'inactive'}`}
                      >
                        {country.active ? '✅ Active' : '❌ Hidden'}
                      </button>
                    </td>
                    
                    <td className="sdc-admin-actions-cell">
                      <div className="sdc-admin-action-buttons">
                        <button
                          onClick={() => handleEdit(country)}
                          className="sdc-admincoun-edit-btn"
                          title="Edit"
                        >
                          <FaEdit /> Edit
                        </button>
                        
                        <button
                          onClick={() => handleDelete(country.id, country.name)}
                          className="sdc-admincoun-delete-btn"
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
                Showing {filteredCountries.length} of {countries.length} countries.
                {searchTerm && ' (Filtered by search)'}
                Active countries will appear on the public website.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}