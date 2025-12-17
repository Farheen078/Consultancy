// src/components/Admin/AdminContact.jsx - COMPLETE
import React, { useState, useEffect } from 'react';
import { 
  collection, 
  doc, 
  getDocs, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy,
  where,
  Timestamp
} from 'firebase/firestore';
import { db } from '../../firebase-config';
import './AdminContact.css';
import { 
  FaEnvelope, 
  FaPhone, 
  FaGraduationCap, 
  FaCalendar,
  FaEye,
  FaCheck,
  FaReply,
  FaTrash,
  FaFilter,
  FaSearch,
  FaGlobe,
  FaTag,
  FaClock,
  FaCalendarAlt,
  FaStar,
  FaExclamationCircle,
  FaCheckCircle,
  FaSpinner,
  FaTimesCircle,
  FaArchive
} from 'react-icons/fa';

// Helper function to format Firebase Timestamp
const formatFirebaseDate = (timestamp) => {
  if (!timestamp) return '';
  
  try {
    if (timestamp.seconds !== undefined) {
      return new Date(timestamp.seconds * 1000).toLocaleString();
    }
    if (typeof timestamp.toDate === 'function') {
      return timestamp.toDate().toLocaleString();
    }
    if (timestamp instanceof Date) {
      return timestamp.toLocaleString();
    }
    if (typeof timestamp === 'string') {
      return new Date(timestamp).toLocaleString();
    }
    return '';
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

// Time ago function
const timeAgo = (timestamp) => {
  if (!timestamp) return '';
  
  try {
    let date;
    if (timestamp.seconds !== undefined) {
      date = new Date(timestamp.seconds * 1000);
    } else if (typeof timestamp.toDate === 'function') {
      date = timestamp.toDate();
    } else if (timestamp instanceof Date) {
      date = timestamp;
    } else {
      date = new Date(timestamp);
    }
    
    const seconds = Math.floor((new Date() - date) / 1000);
    
    let interval = Math.floor(seconds / 31536000);
    if (interval > 1) return `${interval} years ago`;
    
    interval = Math.floor(seconds / 2592000);
    if (interval > 1) return `${interval} months ago`;
    
    interval = Math.floor(seconds / 86400);
    if (interval > 1) return `${interval} days ago`;
    
    interval = Math.floor(seconds / 3600);
    if (interval > 1) return `${interval} hours ago`;
    
    interval = Math.floor(seconds / 60);
    if (interval > 1) return `${interval} minutes ago`;
    
    return 'Just now';
  } catch (error) {
    return '';
  }
};

export default function AdminContact() {
  // State management
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'details'
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSource, setFilterSource] = useState('all');
  const [replyMessage, setReplyMessage] = useState('');
  const [adminNote, setAdminNote] = useState('');
  const [replying, setReplying] = useState(false);
  const [updating, setUpdating] = useState(false);
  
  // Status options
  const statusOptions = [
    { value: 'all', label: 'All Status', color: '#666' },
    { value: 'new', label: 'New', color: '#2196F3' },
    { value: 'read', label: 'Read', color: '#4CAF50' },
    { value: 'replied', label: 'Replied', color: '#9C27B0' },
    { value: 'spam', label: 'Spam', color: '#F44336' },
    { value: 'archived', label: 'Archived', color: '#795548' }
  ];
  
  // Source options
  const sourceOptions = [
    { value: 'all', label: 'All Sources', icon: '🌐' },
    { value: 'contact-page', label: 'Contact Page', icon: '📞' },
    { value: 'usa-page', label: 'USA Page', icon: '🇺🇸' },
    { value: 'uk-page', label: 'UK Page', icon: '🇬🇧' },
    { value: 'germany-page', label: 'Germany Page', icon: '🇩🇪' },
    { value: 'canada-page', label: 'Canada Page', icon: '🇨🇦' },
    { value: 'australia-page', label: 'Australia Page', icon: '🇦🇺' },
    { value: 'japan-page', label: 'Japan Page', icon: '🇯🇵' },
    { value: 'career-counseling', label: 'Career Counseling', icon: '💼' },
    { value: 'test-preparation', label: 'Test Preparation', icon: '📚' }
  ];
  
  // Priority options
  const priorityOptions = [
    { value: 'low', label: 'Low', color: '#4CAF50' },
    { value: 'medium', label: 'Medium', color: '#FF9800' },
    { value: 'high', label: 'High', color: '#F44336' },
    { value: 'urgent', label: 'Urgent', color: '#D32F2F' }
  ];

  // Fetch all contacts from Firestore
  const fetchContacts = async () => {
    setLoading(true);
    try {
      const contactsRef = collection(db, 'contacts');
      const q = query(contactsRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const contactsList = [];
      querySnapshot.forEach((doc) => {
        contactsList.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      setContacts(contactsList);
      setFilteredContacts(contactsList);
      console.log('✅ Loaded', contactsList.length, 'contacts from Firestore');
    } catch (error) {
      console.error('❌ Error fetching contacts:', error);
      alert('Failed to load contacts: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load contacts on component mount
  useEffect(() => {
    fetchContacts();
  }, []);

  // Apply filters and search
  useEffect(() => {
    let filtered = [...contacts];
    
    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(contact => contact.status === filterStatus);
    }
    
    // Apply source filter
    if (filterSource !== 'all') {
      filtered = filtered.filter(contact => contact.source === filterSource);
    }
    
    // Apply search
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(contact => 
        contact.name?.toLowerCase().includes(term) ||
        contact.email?.toLowerCase().includes(term) ||
        contact.phone?.toLowerCase().includes(term) ||
        contact.message?.toLowerCase().includes(term) ||
        contact.interest?.toLowerCase().includes(term)
      );
    }
    
    setFilteredContacts(filtered);
  }, [contacts, filterStatus, filterSource, searchTerm]);

  // Get status color
  const getStatusColor = (status) => {
    const statusOption = statusOptions.find(opt => opt.value === status);
    return statusOption ? statusOption.color : '#666';
  };

  // Get source icon
  const getSourceIcon = (source) => {
    const sourceOption = sourceOptions.find(opt => opt.value === source);
    return sourceOption ? sourceOption.icon : '📄';
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    const priorityOption = priorityOptions.find(opt => opt.value === priority);
    return priorityOption ? priorityOption.color : '#666';
  };

  // View contact details
  const viewContactDetails = (contact) => {
    setSelectedContact(contact);
    setViewMode('details');
    
    // Mark as read if not already read
    if (contact.status === 'new') {
      updateContactStatus(contact.id, 'read');
    }
  };

  // Update contact status
  const updateContactStatus = async (id, newStatus) => {
    try {
      setUpdating(true);
      const contactRef = doc(db, 'contacts', id);
      const updateData = {
        status: newStatus,
        updatedAt: Timestamp.now()
      };
      
      if (newStatus === 'read' && !contacts.find(c => c.id === id)?.readAt) {
        updateData.readAt = Timestamp.now();
      } else if (newStatus === 'replied' && !contacts.find(c => c.id === id)?.repliedAt) {
        updateData.repliedAt = Timestamp.now();
      }
      
      await updateDoc(contactRef, updateData);
      
      // Update local state
      setContacts(prev => prev.map(contact => 
        contact.id === id ? { ...contact, ...updateData } : contact
      ));
      
      if (selectedContact?.id === id) {
        setSelectedContact(prev => ({ ...prev, ...updateData }));
      }
      
      console.log('✅ Updated contact status:', id, newStatus);
    } catch (error) {
      console.error('❌ Error updating status:', error);
      alert('Failed to update status: ' + error.message);
    } finally {
      setUpdating(false);
    }
  };

  // Update contact priority
  const updateContactPriority = async (id, newPriority) => {
    try {
      setUpdating(true);
      const contactRef = doc(db, 'contacts', id);
      await updateDoc(contactRef, {
        priority: newPriority,
        updatedAt: Timestamp.now()
      });
      
      // Update local state
      setContacts(prev => prev.map(contact => 
        contact.id === id ? { ...contact, priority: newPriority, updatedAt: Timestamp.now() } : contact
      ));
      
      if (selectedContact?.id === id) {
        setSelectedContact(prev => ({ ...prev, priority: newPriority, updatedAt: Timestamp.now() }));
      }
      
      console.log('✅ Updated contact priority:', id, newPriority);
    } catch (error) {
      console.error('❌ Error updating priority:', error);
      alert('Failed to update priority: ' + error.message);
    } finally {
      setUpdating(false);
    }
  };

  // Add admin note
  const addAdminNote = async () => {
    if (!adminNote.trim() || !selectedContact) return;
    
    try {
      setUpdating(true);
      const contactRef = doc(db, 'contacts', selectedContact.id);
      const currentNotes = selectedContact.adminNotes || '';
      const newNote = `${currentNotes ? currentNotes + '\n\n' : ''}${new Date().toLocaleString()}: ${adminNote}`;
      
      await updateDoc(contactRef, {
        adminNotes: newNote,
        updatedAt: Timestamp.now()
      });
      
      // Update local state
      setSelectedContact(prev => ({ ...prev, adminNotes: newNote, updatedAt: Timestamp.now() }));
      setContacts(prev => prev.map(contact => 
        contact.id === selectedContact.id ? { ...contact, adminNotes: newNote, updatedAt: Timestamp.now() } : contact
      ));
      
      setAdminNote('');
      console.log('✅ Added admin note to contact:', selectedContact.id);
    } catch (error) {
      console.error('❌ Error adding note:', error);
      alert('Failed to add note: ' + error.message);
    } finally {
      setUpdating(false);
    }
  };

  // Send reply
  const sendReply = async () => {
    if (!replyMessage.trim() || !selectedContact) {
      alert('Please enter a reply message');
      return;
    }
    
    try {
      setReplying(true);
      const contactRef = doc(db, 'contacts', selectedContact.id);
      const currentReplies = selectedContact.replies || [];
      const newReply = {
        id: `reply_${Date.now()}`,
        adminEmail: localStorage.getItem('adminEmail') || 'admin@sdc.com',
        message: replyMessage,
        timestamp: Timestamp.now()
      };
      
      await updateDoc(contactRef, {
        replies: [...currentReplies, newReply],
        status: 'replied',
        repliedAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      });
      
      // Update local state
      const updatedContact = {
        ...selectedContact,
        replies: [...currentReplies, newReply],
        status: 'replied',
        repliedAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };
      
      setSelectedContact(updatedContact);
      setContacts(prev => prev.map(contact => 
        contact.id === selectedContact.id ? updatedContact : contact
      ));
      
      setReplyMessage('');
      alert('✅ Reply sent successfully!');
      console.log('✅ Sent reply to contact:', selectedContact.id);
    } catch (error) {
      console.error('❌ Error sending reply:', error);
      alert('Failed to send reply: ' + error.message);
    } finally {
      setReplying(false);
    }
  };

  // Delete contact
  const deleteContact = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      return;
    }
    
    try {
      await deleteDoc(doc(db, 'contacts', id));
      console.log('✅ Deleted contact:', id);
      
      // Update local state
      setContacts(prev => prev.filter(contact => contact.id !== id));
      setFilteredContacts(prev => prev.filter(contact => contact.id !== id));
      
      if (selectedContact?.id === id) {
        setSelectedContact(null);
        setViewMode('list');
      }
      
      alert('✅ Contact deleted successfully!');
    } catch (error) {
      console.error('❌ Error deleting contact:', error);
      alert('Failed to delete contact: ' + error.message);
    }
  };

  // Reset filters
  const resetFilters = () => {
    setFilterStatus('all');
    setFilterSource('all');
    setSearchTerm('');
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'new': return <FaExclamationCircle />;
      case 'read': return <FaEye />;
      case 'replied': return <FaReply />;
      case 'spam': return <FaTimesCircle />;
      case 'archived': return <FaArchive />;
      default: return <FaClock />;
    }
  };

  // Contact Details View
  const renderContactDetails = () => {
    if (!selectedContact) return null;
    
    const contact = selectedContact;
    
    return (
      <div className="sdc-admin-contact-details">
        <div className="sdc-admin-details-header">
          <button 
            className="sdc-admin-back-btn"
            onClick={() => setViewMode('list')}
          >
            ← Back to List
          </button>
          <h3>Contact Details</h3>
        </div>
        
        <div className="sdc-admin-contact-info-grid">
          {/* Contact Card */}
          <div className="sdc-admin-contact-card">
            <div className="sdc-admin-contact-header">
              <div className="sdc-admin-contact-avatar">
                {contact.name?.charAt(0).toUpperCase() || '?'}
              </div>
              <div>
                <h4>{contact.name || 'No Name'}</h4>
                <p className="sdc-admin-contact-email">
                  <FaEnvelope /> {contact.email || 'No email'}
                </p>
              </div>
            </div>
            
            <div className="sdc-admin-contact-meta">
              <div className="sdc-admin-contact-meta-item">
                <FaPhone /> <strong>Phone:</strong> {contact.phone || 'Not provided'}
              </div>
              <div className="sdc-admin-contact-meta-item">
                <FaGlobe /> <strong>Source:</strong> {getSourceIcon(contact.source)} {contact.sourceDetails || contact.source || 'Unknown'}
              </div>
              <div className="sdc-admin-contact-meta-item">
                <FaCalendar /> <strong>Received:</strong> {formatFirebaseDate(contact.createdAt)}
              </div>
              <div className="sdc-admin-contact-meta-item">
                <FaTag /> <strong>Interest:</strong> {contact.interest || 'General Inquiry'}
              </div>
              {contact.programType && (
                <div className="sdc-admin-contact-meta-item">
                  <FaGraduationCap /> <strong>Program:</strong> {contact.programType}
                </div>
              )}
              {contact.intakeYear && (
                <div className="sdc-admin-contact-meta-item">
                  <FaCalendarAlt /> <strong>Intake:</strong> {contact.intakeYear}
                </div>
              )}
            </div>
            
            <div className="sdc-admin-contact-status-controls">
              <div className="sdc-admin-status-selector">
                <label>Status:</label>
                <div className="sdc-admin-status-buttons">
                  {statusOptions
                    .filter(opt => opt.value !== 'all')
                    .map(opt => (
                      <button
                        key={opt.value}
                        className={`sdc-admin-status-option ${contact.status === opt.value ? 'active' : ''}`}
                        onClick={() => updateContactStatus(contact.id, opt.value)}
                        style={{ backgroundColor: opt.color }}
                      >
                        {getStatusIcon(opt.value)} {opt.label}
                      </button>
                    ))}
                </div>
              </div>
              
              <div className="sdc-admin-priority-selector">
                <label>Priority:</label>
                <div className="sdc-admin-priority-buttons">
                  {priorityOptions.map(opt => (
                    <button
                      key={opt.value}
                      className={`sdc-admin-priority-option ${contact.priority === opt.value ? 'active' : ''}`}
                      onClick={() => updateContactPriority(contact.id, opt.value)}
                      style={{ 
                        backgroundColor: contact.priority === opt.value ? opt.color : '#f5f5f5',
                        color: contact.priority === opt.value ? 'white' : opt.color,
                        borderColor: opt.color
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Message Section */}
          <div className="sdc-admin-message-section">
            <h4>Message</h4>
            <div className="sdc-admin-message-content">
              {contact.message || 'No message provided.'}
            </div>
            
            {/* Admin Notes */}
            <div className="sdc-admin-notes-section">
              <h4>Admin Notes</h4>
              {contact.adminNotes ? (
                <div className="sdc-admin-notes-content">
                  {contact.adminNotes.split('\n\n').map((note, idx) => (
                    <div key={idx} className="sdc-admin-note-item">
                      {note}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="sdc-admin-no-notes">No notes yet.</p>
              )}
              
              <div className="sdc-admin-add-note">
                <textarea
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder="Add a note about this contact..."
                  rows="3"
                />
                <button 
                  onClick={addAdminNote}
                  disabled={!adminNote.trim() || updating}
                  className="sdc-admin-add-note-btn"
                >
                  {updating ? <FaSpinner className="spinner" /> : 'Add Note'}
                </button>
              </div>
            </div>
            
            {/* Reply History */}
            <div className="sdc-admin-replies-section">
              <h4>Reply History</h4>
              {contact.replies && contact.replies.length > 0 ? (
                <div className="sdc-admin-replies-list">
                  {contact.replies.map((reply) => (
                    <div key={reply.id} className="sdc-admin-reply-item">
                      <div className="sdc-admin-reply-header">
                        <strong>{reply.adminEmail}</strong>
                        <span>{formatFirebaseDate(reply.timestamp)}</span>
                      </div>
                      <div className="sdc-admin-reply-message">
                        {reply.message}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="sdc-admin-no-replies">No replies yet.</p>
              )}
              
              {/* Send Reply */}
              <div className="sdc-admin-send-reply">
                <h5>Send Reply</h5>
                <textarea
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Type your reply message here..."
                  rows="4"
                />
                <button 
                  onClick={sendReply}
                  disabled={!replyMessage.trim() || replying}
                  className="sdc-admin-send-reply-btn"
                >
                  {replying ? <FaSpinner className="spinner" /> : <FaReply />} 
                  Send Reply
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Contact List View
  const renderContactList = () => {
    return (
      <>
        {/* Filters */}
        <div className="sdc-admin-contact-filters">
          <div className="sdc-admin-filter-group">
            <label><FaFilter /> Status</label>
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              className="sdc-admin-filter-select"
            >
              {statusOptions.map(opt => (
                <option key={opt.value} value={opt.value} style={{ color: opt.color }}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          
          <div className="sdc-admin-filter-group">
            <label><FaGlobe /> Source</label>
            <select 
              value={filterSource} 
              onChange={(e) => setFilterSource(e.target.value)}
              className="sdc-admin-filter-select"
            >
              {sourceOptions.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.icon} {opt.label}
                </option>
              ))}
            </select>
          </div>
          
          <div className="sdc-admin-search-group">
            <FaSearch className="sdc-admin-search-icon" />
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="sdc-admin-search-input"
            />
          </div>
          
          <button 
            onClick={resetFilters}
            className="sdc-admin-reset-filters"
          >
            Reset Filters
          </button>
        </div>
        
        {/* Stats */}
        <div className="sdc-admin-contact-stats">
          <div className="sdc-admin-stat-card">
            <div className="sdc-admin-stat-value">{contacts.length}</div>
            <div className="sdc-admin-stat-label">Total Contacts</div>
          </div>
          <div className="sdc-admin-stat-card">
            <div className="sdc-admin-stat-value" style={{ color: '#2196F3' }}>
              {contacts.filter(c => c.status === 'new').length}
            </div>
            <div className="sdc-admin-stat-label">New</div>
          </div>
          <div className="sdc-admin-stat-card">
            <div className="sdc-admin-stat-value" style={{ color: '#4CAF50' }}>
              {contacts.filter(c => c.status === 'read').length}
            </div>
            <div className="sdc-admin-stat-label">Read</div>
          </div>
          <div className="sdc-admin-stat-card">
            <div className="sdc-admin-stat-value" style={{ color: '#9C27B0' }}>
              {contacts.filter(c => c.status === 'replied').length}
            </div>
            <div className="sdc-admin-stat-label">Replied</div>
          </div>
        </div>
        
        {/* Contact List */}
        {loading ? (
          <div className="sdc-admin-loading">
            <div className="sdc-admin-spinner"></div>
            <p>Loading contacts from Firebase...</p>
          </div>
        ) : filteredContacts.length === 0 ? (
          <div className="sdc-admin-empty-state">
            <p>📭 {searchTerm || filterStatus !== 'all' || filterSource !== 'all' 
              ? 'No contacts found matching your filters.' 
              : 'No contacts found in Firestore.'}
            </p>
          </div>
        ) : (
          <div className="sdc-admin-contact-table-container">
            <table className="sdc-admin-contact-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Contact</th>
                  <th>Message</th>
                  <th>Source</th>
                  <th>Received</th>
                  <th>Priority</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContacts.map((contact) => (
                  <tr key={contact.id} className={`status-${contact.status}`}>
                    <td className="sdc-admin-status-cell">
                      <div 
                        className="sdc-admin-status-badge"
                        style={{ backgroundColor: getStatusColor(contact.status) }}
                      >
                        {getStatusIcon(contact.status)} {statusOptions.find(opt => opt.value === contact.status)?.label}
                      </div>
                    </td>
                    
                    <td className="sdc-admin-contact-cell">
                      <div className="sdc-admin-contact-info">
                        <strong>{contact.name || 'Anonymous'}</strong>
                        <div className="sdc-admin-contact-details">
                          <span><FaEnvelope /> {contact.email || 'No email'}</span>
                          {contact.phone && <span><FaPhone /> {contact.phone}</span>}
                        </div>
                      </div>
                    </td>
                    
                    <td className="sdc-admin-message-cell">
                      <div className="sdc-admin-message-preview">
                        {contact.message?.substring(0, 100)}{contact.message?.length > 100 ? '...' : ''}
                      </div>
                      {contact.interest && (
                        <div className="sdc-admin-interest">
                          <FaTag /> {contact.interest}
                        </div>
                      )}
                    </td>
                    
                    <td className="sdc-admin-source-cell">
                      <div className="sdc-admin-source-info">
                        <span className="sdc-admin-source-icon">
                          {getSourceIcon(contact.source)}
                        </span>
                        <span>{contact.sourceDetails || contact.source || 'Unknown'}</span>
                      </div>
                    </td>
                    
                    <td className="sdc-admin-date-cell">
                      <div className="sdc-admin-date-info">
                        <div>{formatFirebaseDate(contact.createdAt).split(',')[0]}</div>
                        <div className="sdc-admin-time-ago">
                          <FaClock /> {timeAgo(contact.createdAt)}
                        </div>
                      </div>
                    </td>
                    
                    <td className="sdc-admin-priority-cell">
                      <div 
                        className="sdc-admin-priority-badge"
                        style={{ 
                          backgroundColor: getPriorityColor(contact.priority),
                          color: 'white'
                        }}
                      >
                        {contact.priority || 'medium'}
                      </div>
                    </td>
                    
                    <td className="sdc-admin-actions-cell">
                      <div className="sdc-admin-contact-actions-list">
                        <button
                          onClick={() => viewContactDetails(contact)}
                          className="sdc-admin-view-btn"
                          title="View Details"
                        >
                          <FaEye /> View
                        </button>
                        
                        <button
                          onClick={() => updateContactStatus(contact.id, 
                            contact.status === 'new' ? 'read' : 
                            contact.status === 'read' ? 'replied' : 'read'
                          )}
                          className="sdc-admin-mark-btn"
                          title="Change Status"
                        >
                          {contact.status === 'new' ? <FaEye /> : 
                           contact.status === 'read' ? <FaReply /> : <FaCheck />}
                        </button>
                        
                        <button
                          onClick={() => deleteContact(contact.id, contact.name)}
                          className="sdc-admin-delete-btn"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <div className="sdc-admin-table-footer">
              <p>
                Showing {filteredContacts.length} of {contacts.length} contacts.
                {searchTerm && ' (Filtered by search)'}
                {filterStatus !== 'all' && ` (Status: ${statusOptions.find(opt => opt.value === filterStatus)?.label})`}
                {filterSource !== 'all' && ` (Source: ${sourceOptions.find(opt => opt.value === filterSource)?.label})`}
              </p>
            </div>
          </div>
        )}
      </>
    );
  };

  return (
    <div className="sdc-admin-contact">
      {/* Header */}
      <div className="sdc-admin-contact-header">
        <h1 className="sdc-admin-contact-title">
          <FaEnvelope /> Contact Management
        </h1>
      
      </div>

      {/* Main Content */}
      <div className="sdc-admin-contact-content">
        {viewMode === 'list' ? renderContactList() : renderContactDetails()}
      </div>
    </div>
  );
}