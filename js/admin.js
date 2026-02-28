// ========================================
// Admin Dashboard JavaScript
// ========================================

// Load admin dashboard data
function loadDashboardData() {
    loadOverviewStats();
    loadRecentAppointments();
    loadDoctorsTable();
    loadPatientsTable();
    loadAllAppointments();
}

// Load overview statistics
function loadOverviewStats() {
    // In production, fetch from Supabase
    // For demo, use animated counters
    
    animateCounter('totalPatients', 1234, 2000);
    animateCounter('totalDoctors', 28, 50);
    animateCounter('todayAppointments', 45, 100);
    animateCounter('monthlyRevenue', 45200, 100000, '$', 'K');
}

// Animate counter
function animateCounter(elementId, start, end, prefix = '', suffix = '') {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const duration = 1500;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (end - start) * easeOutQuart);
        
        if (suffix === 'K') {
            element.textContent = prefix + (current / 1000).toFixed(1) + suffix;
        } else {
            element.textContent = prefix + current.toLocaleString() + suffix;
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// Load recent appointments
function loadRecentAppointments() {
    const appointments = getMockData('appointments');
    const tbody = document.getElementById('recentAppointmentsTable');
    
    if (tbody) {
        tbody.innerHTML = appointments.slice(0, 4).map(apt => `
            <tr>
                <td>${apt.patient_name}</td>
                <td>${apt.doctor_name}</td>
                <td>${formatTimeDisplay(apt.time)}</td>
                <td><span class="status-badge ${getStatusBadgeClass(apt.status)}">${capitalizeFirst(apt.status)}</span></td>
            </tr>
        `).join('');
    }
}

// Load doctors table
function loadDoctorsTable() {
    const doctors = getMockData('doctors');
    const tbody = document.getElementById('doctorsTable');
    
    if (tbody) {
        tbody.innerHTML = doctors.map(doctor => `
            <tr>
                <td>
                    <div class="d-flex align-center gap-1">
                        <div class="user-avatar" style="width: 35px; height: 35px; font-size: 0.9rem;">${getInitials(doctor.name)}</div>
                        <span>${doctor.name}</span>
                    </div>
                </td>
                <td>${doctor.specialization}</td>
                <td>${doctor.email}</td>
                <td>${doctor.phone}</td>
                <td>${doctor.patients}</td>
                <td><span class="status-badge ${getStatusBadgeClass(doctor.status)}">${capitalizeFirst(doctor.status)}</span></td>
                <td>
                    <button class="action-btn" title="Edit" onclick="editDoctor(${doctor.id})"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete" title="Delete" onclick="deleteDoctor(${doctor.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    }
}

// Load patients table
function loadPatientsTable() {
    const patients = getMockData('patients');
    const tbody = document.getElementById('patientsTable');
    
    if (tbody) {
        tbody.innerHTML = patients.map(patient => `
            <tr>
                <td>${patient.name}</td>
                <td>${patient.age}</td>
                <td>${patient.gender}</td>
                <td>${patient.contact}</td>
                <td><span class="status-badge danger">${patient.blood_group}</span></td>
                <td>${patient.last_visit}</td>
                <td>
                    <button class="action-btn" title="View" onclick="viewPatient(${patient.id})"><i class="fas fa-eye"></i></button>
                    <button class="action-btn" title="Edit" onclick="editPatient(${patient.id})"><i class="fas fa-edit"></i></button>
                </td>
            </tr>
        `).join('');
    }
}

// Load all appointments
function loadAllAppointments() {
    const appointments = getMockData('appointments');
    const tbody = document.getElementById('allAppointmentsTable');
    
    if (tbody) {
        tbody.innerHTML = appointments.map(apt => `
            <tr>
                <td>${apt.patient_name}</td>
                <td>${apt.doctor_name}</td>
                <td>${formatDate(apt.date)}</td>
                <td>${formatTimeDisplay(apt.time)}</td>
                <td>${capitalizeFirst(apt.type)}</td>
                <td><span class="status-badge ${getStatusBadgeClass(apt.status)}">${capitalizeFirst(apt.status)}</span></td>
                <td>
                    <button class="action-btn" title="View" onclick="viewAppointment(${apt.id})"><i class="fas fa-eye"></i></button>
                    <button class="action-btn" title="Edit" onclick="editAppointment(${apt.id})"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete" title="Cancel" onclick="cancelAppointment(${apt.id})"><i class="fas fa-times"></i></button>
                </td>
            </tr>
        `).join('');
    }
    
    // Update pending count
    const pendingCount = appointments.filter(a => a.status === 'pending').length;
    const badge = document.getElementById('pendingAppointments');
    if (badge) {
        badge.textContent = pendingCount;
        if (pendingCount > 0) {
            badge.style.display = 'inline-flex';
        }
    }
}

// Helper functions
function formatTimeDisplay(time) {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

// CRUD Operations (Demo)
function editDoctor(id) {
    const doctor = getMockData('doctors').find(d => d.id === id);
    if (doctor) {
        alert(`Edit Doctor:\n${doctor.name}\n${doctor.specialization}\n${doctor.email}`);
    }
}

function deleteDoctor(id) {
    if (confirm('Are you sure you want to delete this doctor?')) {
        showToast('Doctor deleted successfully', 'success');
        // In production: delete from Supabase
        loadDoctorsTable();
    }
}

function viewPatient(id) {
    const patient = getMockData('patients').find(p => p.id === id);
    if (patient) {
        alert(`Patient Details:\n\nName: ${patient.name}\nAge: ${patient.age}\nGender: ${patient.gender}\nContact: ${patient.contact}\nBlood Group: ${patient.blood_group}`);
    }
}

function editPatient(id) {
    const patient = getMockData('patients').find(p => p.id === id);
    if (patient) {
        alert(`Edit Patient:\n${patient.name}`);
    }
}

function viewAppointment(id) {
    const appointment = getMockData('appointments').find(a => a.id === id);
    if (appointment) {
        alert(`Appointment Details:\n\nPatient: ${appointment.patient_name}\nDoctor: ${appointment.doctor_name}\nDate: ${appointment.date}\nTime: ${appointment.time}\nType: ${appointment.type}\nStatus: ${appointment.status}`);
    }
}

function editAppointment(id) {
    const appointment = getMockData('appointments').find(a => a.id === id);
    if (appointment) {
        alert(`Edit Appointment:\n${appointment.patient_name} - ${appointment.doctor_name}`);
    }
}

function cancelAppointment(id) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        showToast('Appointment cancelled', 'warning');
        loadAllAppointments();
    }
}

// Form handlers
document.getElementById('addDoctorForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // In production: save to Supabase
    console.log('Adding doctor:', data);
    
    closeModal('addDoctorModal');
    showToast('Doctor added successfully!', 'success');
    loadDoctorsTable();
});

document.getElementById('addPatientForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // In production: save to Supabase
    console.log('Adding patient:', data);
    
    closeModal('addPatientModal');
    showToast('Patient added successfully!', 'success');
    loadPatientsTable();
});

document.getElementById('addAppointmentForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // In production: save to Supabase
    console.log('Adding appointment:', data);
    
    closeModal('addAppointmentModal');
    showToast('Appointment created successfully!', 'success');
    loadAllAppointments();
});

// Notification count updater
function updateNotificationCount() {
    const count = Math.floor(Math.random() * 5) + 1;
    const badge = document.getElementById('notificationCount');
    if (badge) {
        badge.textContent = count;
    }
}

// Update notifications every 30 seconds
setInterval(updateNotificationCount, 30000);

console.log('👨‍💼 Admin Dashboard Loaded');
