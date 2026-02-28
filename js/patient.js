// ========================================
// Patient Dashboard JavaScript
// ========================================

let currentPatient = null;

document.addEventListener('DOMContentLoaded', function() {
    currentPatient = protectRoute(['patient']);
    if (!currentPatient) return;
    
    updateDateTime();
    setInterval(updateDateTime, 1000);
    loadPatientData();
    
    console.log('👤 Patient Dashboard Loaded');
});

function loadPatientData() {
    loadAppointments();
    loadPrescriptions();
}

function loadAppointments() {
    const appointments = [
        { id: 1, doctor: 'Dr. Sarah Johnson', date: '2024-01-16', time: '10:00', type: 'Follow-up', status: 'confirmed' },
        { id: 2, doctor: 'Dr. Sarah Johnson', date: '2024-01-15', time: '09:00', type: 'Consultation', status: 'completed' },
        { id: 3, doctor: 'Dr. Michael Kim', date: '2024-01-10', time: '14:00', type: 'Checkup', status: 'completed' }
    ];
    
    const tbody = document.getElementById('patientAppointmentsTable');
    if (tbody) {
        tbody.innerHTML = appointments.map(apt => `
            <tr>
                <td><strong>${apt.doctor}</strong></td>
                <td>${formatDate(apt.date)}</td>
                <td>${formatTimeDisplay(apt.time)}</td>
                <td><span class="status-badge info">${apt.type}</span></td>
                <td><span class="status-badge ${getStatusBadgeClass(apt.status)}">${capitalizeFirst(apt.status)}</span></td>
                <td>
                    ${apt.status !== 'completed' ? `
                        <button class="btn btn-outline btn-sm" onclick="rescheduleAppointment(${apt.id})">Reschedule</button>
                        <button class="btn btn-outline btn-sm delete" onclick="cancelAppointment(${apt.id})">Cancel</button>
                    ` : `
                        <button class="btn btn-outline btn-sm" onclick="viewAppointment(${apt.id})">View</button>
                    `}
                </td>
            </tr>
        `).join('');
    }
}

function loadPrescriptions() {
    const prescriptions = [
        { id: 1, date: '2024-01-15', doctor: 'Dr. Sarah Johnson', diagnosis: 'Viral Fever', medicines: 3 },
        { id: 2, date: '2024-01-10', doctor: 'Dr. Sarah Johnson', diagnosis: 'Hypertension', medicines: 2 },
        { id: 3, date: '2023-12-20', doctor: 'Dr. Michael Kim', diagnosis: 'Infection', medicines: 4 }
    ];
    
    const tbody = document.getElementById('patientPrescriptionsTable');
    if (tbody) {
        tbody.innerHTML = prescriptions.map(rx => `
            <tr>
                <td>${formatDate(rx.date)}</td>
                <td><strong>${rx.doctor}</strong></td>
                <td>${rx.diagnosis}</td>
                <td><span class="status-badge info">${rx.medicines} medicines</span></td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="viewPrescription(${rx.id})">
                        <i class="fas fa-eye"></i> View
                    </button>
                    <button class="btn btn-outline btn-sm" onclick="downloadPrescription(${rx.id})">
                        <i class="fas fa-download"></i> PDF
                    </button>
                </td>
            </tr>
        `).join('');
    }
}

function rescheduleAppointment(id) {
    alert('Reschedule Appointment:\n\nSelect new date and time from available slots.');
}

function cancelAppointment(id) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        showToast('Appointment cancelled', 'warning');
    }
}

function viewAppointment(id) {
    alert('Viewing appointment details...');
}

function viewPrescription(id) {
    alert('Viewing prescription details...\n\n💊 Medicines\n📋 Dosage Instructions\n📝 Additional Notes');
}

function downloadPrescription(id) {
    showToast('Downloading prescription PDF...', 'success');
    setTimeout(() => {
        alert('PDF Downloaded! Check your downloads folder.');
    }, 1000);
}

function contactDoctor() {
    const message = prompt('Enter your message to the doctor:');
    if (message) {
        showToast('Message sent to doctor!', 'success');
    }
}

function editProfile() {
    alert('Edit Profile:\n\nYou can update your contact information, medical history, and allergies here.');
}

function formatTimeDisplay(time) {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}
