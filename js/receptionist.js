// ========================================
// Receptionist Dashboard JavaScript
// ========================================

let currentReceptionist = null;

document.addEventListener('DOMContentLoaded', function() {
    currentReceptionist = protectRoute(['receptionist']);
    if (!currentReceptionist) return;
    
    updateDateTime();
    setInterval(updateDateTime, 1000);
    loadReceptionistData();
    
    console.log('👩‍💼 Receptionist Dashboard Loaded');
});

function loadReceptionistData() {
    loadAppointments();
    loadPatients();
    loadDoctors();
    loadInvoices();
}

function loadAppointments() {
    const appointments = [
        { id: 1, patient: 'Michael Brown', doctor: 'Dr. Sarah Johnson', date: '2024-01-15', time: '09:00', type: 'Consultation', status: 'confirmed' },
        { id: 2, patient: 'Lisa Wilson', doctor: 'Dr. Sarah Johnson', date: '2024-01-15', time: '10:00', type: 'Follow-up', status: 'pending' },
        { id: 3, patient: 'David Lee', doctor: 'Dr. Michael Kim', date: '2024-01-15', time: '11:00', type: 'Consultation', status: 'waiting' },
        { id: 4, patient: 'Anna Martinez', doctor: 'Dr. Sarah Johnson', date: '2024-01-15', time: '14:00', type: 'Checkup', status: 'confirmed' },
        { id: 5, patient: 'John Smith', doctor: 'Dr. Emily Parker', date: '2024-01-16', time: '09:00', type: 'Consultation', status: 'pending' }
    ];
    
    const tbody = document.getElementById('appointmentsTable');
    if (tbody) {
        tbody.innerHTML = appointments.map(apt => `
            <tr>
                <td><strong>${apt.patient}</strong></td>
                <td>${apt.doctor}</td>
                <td>${formatDate(apt.date)}</td>
                <td>${formatTimeDisplay(apt.time)}</td>
                <td><span class="status-badge info">${apt.type}</span></td>
                <td><span class="status-badge ${getStatusBadgeClass(apt.status)}">${capitalizeFirst(apt.status)}</span></td>
                <td>
                    <button class="btn btn-primary btn-sm btn-icon" onclick="confirmAppointment(${apt.id})"><i class="fas fa-check"></i></button>
                    <button class="btn btn-outline btn-sm btn-icon" onclick="editAppointment(${apt.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-outline btn-sm btn-icon delete" onclick="cancelAppointment(${apt.id})"><i class="fas fa-times"></i></button>
                </td>
            </tr>
        `).join('');
    }
    
    const pending = appointments.filter(a => a.status === 'pending').length;
    const badge = document.getElementById('appointmentCount');
    if (badge) badge.textContent = pending;
}

function loadPatients() {
    const patients = [
        { id: 1, name: 'Michael Brown', age: 45, contact: '+1111111111', last_visit: '2024-01-15' },
        { id: 2, name: 'Lisa Wilson', age: 32, contact: '+2222222222', last_visit: '2024-01-15' },
        { id: 3, name: 'David Lee', age: 58, contact: '+3333333333', last_visit: '2024-01-10' }
    ];
    
    const tbody = document.getElementById('patientsTable');
    if (tbody) {
        tbody.innerHTML = patients.map(p => `
            <tr>
                <td><strong>${p.name}</strong></td>
                <td>${p.age}</td>
                <td>${p.contact}</td>
                <td>${formatDate(p.last_visit)}</td>
                <td>
                    <button class="btn btn-primary btn-sm btn-icon" onclick="viewPatient(${p.id})"><i class="fas fa-eye"></i></button>
                    <button class="btn btn-outline btn-sm btn-icon" onclick="editPatient(${p.id})"><i class="fas fa-edit"></i></button>
                </td>
            </tr>
        `).join('');
    }
}

function loadDoctors() {
    const doctors = [
        { id: 1, name: 'Dr. Sarah Johnson', specialization: 'Cardiology', appointments: 8, availability: 'Available' },
        { id: 2, name: 'Dr. Michael Kim', specialization: 'Neurology', appointments: 6, availability: 'Busy' },
        { id: 3, name: 'Dr. Emily Parker', specialization: 'Pediatrics', appointments: 5, availability: 'Available' }
    ];
    
    const tbody = document.getElementById('doctorsTable');
    if (tbody) {
        tbody.innerHTML = doctors.map(d => `
            <tr>
                <td><strong>${d.name}</strong></td>
                <td>${d.specialization}</td>
                <td>${d.appointments}</td>
                <td><span class="status-badge ${d.availability === 'Available' ? 'success' : 'warning'}">${d.availability}</span></td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="bookForDoctor(${d.id})">Book</button>
                </td>
            </tr>
        `).join('');
    }
}

function loadInvoices() {
    const invoices = [
        { id: 1, invoice: 'INV-001', patient: 'Michael Brown', amount: 50.00, status: 'paid', date: '2024-01-15' },
        { id: 2, invoice: 'INV-002', patient: 'Lisa Wilson', amount: 75.00, status: 'pending', date: '2024-01-15' },
        { id: 3, invoice: 'INV-003', patient: 'David Lee', amount: 100.00, status: 'pending', date: '2024-01-14' }
    ];
    
    const tbody = document.getElementById('invoicesTable');
    if (tbody) {
        tbody.innerHTML = invoices.map(inv => `
            <tr>
                <td><strong>${inv.invoice}</strong></td>
                <td>${inv.patient}</td>
                <td>$${inv.amount.toFixed(2)}</td>
                <td><span class="status-badge ${inv.status === 'paid' ? 'success' : 'warning'}">${capitalizeFirst(inv.status)}</span></td>
                <td>${formatDate(inv.date)}</td>
                <td>
                    ${inv.status === 'pending' ? `
                        <button class="btn btn-primary btn-sm btn-icon" onclick="markPaid(${inv.id})"><i class="fas fa-check"></i></button>
                    ` : ''}
                    <button class="btn btn-outline btn-sm btn-icon" onclick="downloadInvoice(${inv.id})"><i class="fas fa-download"></i></button>
                </td>
            </tr>
        `).join('');
    }
}

function confirmAppointment(id) { showToast('Appointment confirmed!', 'success'); }
function editAppointment(id) { showToast('Edit appointment', 'info'); }
function cancelAppointment(id) { if(confirm('Cancel this appointment?')) { showToast('Appointment cancelled', 'warning'); } }
function viewPatient(id) { alert('Viewing patient details...'); }
function editPatient(id) { alert('Edit patient details...'); }
function bookForDoctor(id) { openModal('addAppointmentModal'); }
function markPaid(id) { showToast('Payment recorded!', 'success'); }
function downloadInvoice(id) { showToast('Downloading invoice...', 'success'); }

function formatTimeDisplay(time) {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}
