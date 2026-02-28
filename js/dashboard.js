// ========================================
// Dashboard Common JavaScript
// ========================================

// Global variables
let currentUser = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    currentUser = protectRoute();
    
    if (!currentUser) {
        return;
    }
    
    // Initialize date and time
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    // Load user info
    loadUserInfo();
    
    // Load dashboard data
    loadDashboardData();
    
    console.log('🏥 Dashboard Initialized');
});

// Update date and time
function updateDateTime() {
    const now = new Date();
    
    // Date display
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateDisplay = document.getElementById('currentDate');
    if (dateDisplay) {
        dateDisplay.textContent = now.toLocaleDateString('en-US', dateOptions);
    }
    
    // Time display
    const timeDisplay = document.getElementById('timeDisplay');
    if (timeDisplay) {
        timeDisplay.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }
}

// Load user info
function loadUserInfo() {
    if (currentUser) {
        const userName = document.getElementById('userName');
        const userAvatar = document.getElementById('userAvatar');
        
        if (userName) {
            userName.textContent = currentUser.name || 'User';
        }
        
        if (userAvatar) {
            const firstLetter = (currentUser.name || 'U').charAt(0).toUpperCase();
            userAvatar.textContent = firstLetter;
        }
    }
}

// Toggle sidebar
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

// Show section
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.classList.add('d-none');
    });
    
    // Remove active from all menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById(sectionName + 'Section');
    if (section) {
        section.classList.remove('d-none');
    }
    
    // Update page title
    const titles = {
        overview: 'Admin Overview',
        doctors: 'Manage Doctors',
        patients: 'All Patients',
        appointments: 'Appointments',
        staff: 'Staff Management',
        analytics: 'Analytics & Reports',
        subscriptions: 'Subscription Plans',
        settings: 'Settings'
    };
    
    const pageTitle = document.getElementById('pageTitle');
    if (pageTitle) {
        pageTitle.textContent = titles[sectionName] || 'Dashboard';
    }
    
    // Set active menu item
    event.target.closest('.menu-item').classList.add('active');
    
    // Close sidebar on mobile
    if (window.innerWidth <= 1024) {
        toggleSidebar();
    }
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('user');
        localStorage.removeItem('isAuthenticated');
        window.location.href = '../pages/login.html';
    }
}

// Show notifications
function showNotifications() {
    alert('Notifications feature coming soon!\n\n📋 You have 3 new notifications:\n1. New appointment request\n2. Payment received\n3. System update available');
}

// Toast notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Load dashboard data (placeholder)
function loadDashboardData() {
    // This will be overridden by specific dashboard JS files
    console.log('Loading dashboard data...');
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Format time
function formatTime(timeString) {
    return timeString;
}

// Get status badge class
function getStatusBadgeClass(status) {
    const statusMap = {
        'confirmed': 'success',
        'completed': 'success',
        'paid': 'success',
        'active': 'success',
        'pending': 'warning',
        'waiting': 'pending',
        'scheduled': 'info',
        'cancelled': 'danger',
        'inactive': 'danger'
    };
    return statusMap[status.toLowerCase()] || 'pending';
}

// API helper functions (for Supabase)
async function fetchData(table, columns = '*') {
    try {
        if (window.SUPABASE_URL === 'YOUR_SUPABASE_URL') {
            // Demo mode - return mock data
            return getMockData(table);
        } else {
            // Real Supabase
            const { data, error } = await supabase.from(table).select(columns);
            if (error) throw error;
            return data;
        }
    } catch (error) {
        console.error('Error fetching data:', error);
        showToast('Failed to load data', 'error');
        return [];
    }
}

async function insertData(table, data) {
    try {
        if (window.SUPABASE_URL === 'YOUR_SUPABASE_URL') {
            // Demo mode
            console.log('Inserting into', table, data);
            showToast('Data saved successfully!', 'success');
            return { id: Date.now(), ...data };
        } else {
            // Real Supabase
            const { data: result, error } = await supabase.from(table).insert(data);
            if (error) throw error;
            showToast('Data saved successfully!', 'success');
            return result;
        }
    } catch (error) {
        console.error('Error inserting data:', error);
        showToast('Failed to save data', 'error');
        return null;
    }
}

// Mock data for demo
function getMockData(table) {
    const mockData = {
        appointments: [
            { id: 1, patient_name: 'Michael Brown', doctor_name: 'Dr. Sarah Johnson', date: '2024-01-15', time: '09:00', type: 'consultation', status: 'confirmed' },
            { id: 2, patient_name: 'Lisa Wilson', doctor_name: 'Dr. Sarah Johnson', date: '2024-01-15', time: '10:00', type: 'follow-up', status: 'pending' },
            { id: 3, patient_name: 'David Lee', doctor_name: 'Dr. Sarah Johnson', date: '2024-01-16', time: '11:00', type: 'consultation', status: 'scheduled' },
            { id: 4, patient_name: 'Anna Martinez', doctor_name: 'Dr. Sarah Johnson', date: '2024-01-15', time: '14:00', type: 'checkup', status: 'waiting' }
        ],
        patients: [
            { id: 1, name: 'Michael Brown', age: 45, gender: 'Male', contact: '+1111111111', blood_group: 'A+', last_visit: '2024-01-15' },
            { id: 2, name: 'Lisa Wilson', age: 32, gender: 'Female', contact: '+2222222222', blood_group: 'O+', last_visit: '2024-01-15' },
            { id: 3, name: 'David Lee', age: 58, gender: 'Male', contact: '+3333333333', blood_group: 'B+', last_visit: '2024-01-16' }
        ],
        doctors: [
            { id: 1, name: 'Dr. Sarah Johnson', specialization: 'Cardiology', email: 'sarah.j@mediaipro.com', phone: '+1234567890', patients: 156, status: 'active' },
            { id: 2, name: 'Dr. Michael Kim', specialization: 'Neurology', email: 'michael.k@mediaipro.com', phone: '+1234567891', patients: 142, status: 'active' }
        ]
    };
    
    return mockData[table] || [];
}
