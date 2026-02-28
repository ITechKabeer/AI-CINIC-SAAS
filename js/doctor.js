// ========================================
// Doctor Dashboard JavaScript with AI Features
// ========================================

// Current user (doctor)
let currentDoctor = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    currentDoctor = protectRoute(['doctor']);
    
    if (!currentDoctor) {
        return;
    }
    
    updateDateTime();
    setInterval(updateDateTime, 1000);
    loadDoctorData();
    
    console.log('👨‍⚕️ Doctor Dashboard Loaded');
});

// Load doctor data
function loadDoctorData() {
    loadAppointments();
    loadMyPatients();
    loadPrescriptions();
    updateStats();
}

// Update statistics
function updateStats() {
    animateCounter('todayCount', 12, 20);
    animateCounter('patientCount', 156, 200);
    animateCounter('waitingCount', 3, 5);
    animateCounter('ratingCount', 4.9, 5, '', '');
}

// Load appointments
function loadAppointments(filter = 'all') {
    const appointments = [
        { id: 1, patient_name: 'Michael Brown', age: 45, gender: 'M', time: '09:00', type: 'Consultation', symptoms: 'Headache, Fever', status: 'completed' },
        { id: 2, patient_name: 'Lisa Wilson', age: 32, gender: 'F', time: '10:00', type: 'Follow-up', symptoms: 'Regular checkup', status: 'pending' },
        { id: 3, patient_name: 'David Lee', age: 58, gender: 'M', time: '11:00', type: 'Consultation', symptoms: 'Chest pain, Shortness of breath', status: 'waiting' },
        { id: 4, patient_name: 'Anna Martinez', age: 28, gender: 'F', time: '14:00', type: 'Checkup', symptoms: 'Fatigue, Dizziness', status: 'pending' },
        { id: 5, patient_name: 'John Smith', age: 42, gender: 'M', time: '15:00', type: 'Consultation', symptoms: 'Abdominal pain', status: 'pending' },
        { id: 6, patient_name: 'Emily Davis', age: 35, gender: 'F', time: '16:00', type: 'Follow-up', symptoms: 'Blood pressure check', status: 'pending' }
    ];
    
    const tbody = document.getElementById('appointmentsTable');
    if (!tbody) return;
    
    let filtered = appointments;
    if (filter === 'pending') {
        filtered = appointments.filter(a => a.status === 'pending' || a.status === 'waiting');
    } else if (filter === 'completed') {
        filtered = appointments.filter(a => a.status === 'completed');
    }
    
    tbody.innerHTML = filtered.map(apt => `
        <tr>
            <td><strong>${formatTimeDisplay(apt.time)}</strong></td>
            <td>
                <div class="d-flex align-center gap-1">
                    <div class="user-avatar" style="width: 35px; height: 35px; font-size: 0.9rem;">${getInitials(apt.patient_name)}</div>
                    <span>${apt.patient_name}</span>
                </div>
            </td>
            <td>${apt.age} / ${apt.gender}</td>
            <td><span class="status-badge info">${apt.type}</span></td>
            <td>${apt.symptoms}</td>
            <td><span class="status-badge ${getStatusBadgeClass(apt.status)}">${capitalizeFirst(apt.status)}</span></td>
            <td>
                <div class="btn-group" style="gap: 0.25rem;">
                    ${apt.status !== 'completed' ? `
                        <button class="btn btn-primary btn-sm btn-icon" title="Start Consultation" onclick="startConsultation(${apt.id})">
                            <i class="fas fa-stethoscope"></i>
                        </button>
                    ` : `
                        <button class="btn btn-outline btn-sm btn-icon" title="View Details" onclick="viewConsultation(${apt.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    `}
                    <button class="btn btn-outline btn-sm btn-icon" title="Patient History" onclick="viewPatientHistory(${apt.id})">
                        <i class="fas fa-history"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    // Update count badge
    const pendingCount = appointments.filter(a => a.status === 'pending' || a.status === 'waiting').length;
    const badge = document.getElementById('appointmentCount');
    if (badge) {
        badge.textContent = pendingCount;
    }
}

// Filter appointments
function filterAppointments(filter) {
    loadAppointments(filter);
}

// Load my patients
function loadMyPatients() {
    const patients = [
        { id: 1, name: 'Michael Brown', age: 45, gender: 'Male', contact: '+1111111111', last_visit: '2024-01-15', next_appointment: '2024-01-22' },
        { id: 2, name: 'Lisa Wilson', age: 32, gender: 'Female', contact: '+2222222222', last_visit: '2024-01-15', next_appointment: '2024-01-20' },
        { id: 3, name: 'David Lee', age: 58, gender: 'Male', contact: '+3333333333', last_visit: '2024-01-10', next_appointment: '2024-01-16' },
        { id: 4, name: 'Anna Martinez', age: 28, gender: 'Female', contact: '+4444444444', last_visit: '2024-01-08', next_appointment: '2024-01-15' },
        { id: 5, name: 'John Smith', age: 42, gender: 'Male', contact: '+5555555555', last_visit: '2024-01-05', next_appointment: '2024-01-18' }
    ];
    
    const tbody = document.getElementById('myPatientsTable');
    if (tbody) {
        tbody.innerHTML = patients.map(patient => `
            <tr>
                <td>
                    <div class="d-flex align-center gap-1">
                        <div class="user-avatar" style="width: 35px; height: 35px; font-size: 0.9rem;">${getInitials(patient.name)}</div>
                        <span>${patient.name}</span>
                    </div>
                </td>
                <td>${patient.age}</td>
                <td>${patient.gender}</td>
                <td>${patient.contact}</td>
                <td>${formatDate(patient.last_visit)}</td>
                <td>${formatDate(patient.next_appointment)}</td>
                <td>
                    <div class="btn-group" style="gap: 0.25rem;">
                        <button class="btn btn-primary btn-sm btn-icon" title="View Profile" onclick="viewPatientProfile(${patient.id})">
                            <i class="fas fa-user"></i>
                        </button>
                        <button class="btn btn-outline btn-sm btn-icon" title="Medical History" onclick="viewPatientHistory(${patient.id})">
                            <i class="fas fa-file-medical"></i>
                        </button>
                        <button class="btn btn-outline btn-sm btn-icon" title="New Prescription" onclick="openPrescriptionForPatient('${patient.name}')">
                            <i class="fas fa-file-prescription"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
}

// Load prescriptions
function loadPrescriptions() {
    const prescriptions = [
        { id: 1, patient_name: 'Michael Brown', date: '2024-01-15', diagnosis: 'Viral Fever', medicines: 3, follow_up: '2024-01-22' },
        { id: 2, patient_name: 'Lisa Wilson', date: '2024-01-14', diagnosis: 'Asthma Control', medicines: 2, follow_up: '2024-02-14' },
        { id: 3, patient_name: 'David Lee', date: '2024-01-10', diagnosis: 'Hypertension', medicines: 4, follow_up: '2024-01-24' },
        { id: 4, patient_name: 'Anna Martinez', date: '2024-01-08', diagnosis: 'Migraine', medicines: 2, follow_up: '2024-01-22' }
    ];
    
    const tbody = document.getElementById('prescriptionsTable');
    if (tbody) {
        tbody.innerHTML = prescriptions.map(rx => `
            <tr>
                <td><strong>${rx.patient_name}</strong></td>
                <td>${formatDate(rx.date)}</td>
                <td>${rx.diagnosis}</td>
                <td><span class="status-badge info">${rx.medicines} medicines</span></td>
                <td>${formatDate(rx.follow_up)}</td>
                <td>
                    <div class="btn-group" style="gap: 0.25rem;">
                        <button class="btn btn-outline btn-sm btn-icon" title="View" onclick="viewPrescription(${rx.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-outline btn-sm btn-icon" title="Download PDF" onclick="downloadPrescription(${rx.id})">
                            <i class="fas fa-download"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
}

// ========================================
// AI Smart Diagnosis System
// ========================================

// AI Diagnosis form handler
document.getElementById('aiDiagnosisForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const patientName = document.getElementById('diagnosisPatientName').value;
    const age = document.getElementById('diagnosisAge').value;
    const gender = document.getElementById('diagnosisGender').value;
    
    // Get selected symptoms
    const symptomCheckboxes = document.querySelectorAll('input[name="symptoms"]:checked');
    const symptoms = Array.from(symptomCheckboxes).map(cb => cb.value);
    
    const medicalHistory = document.getElementById('medicalHistory').value;
    const additionalNotes = document.getElementById('additionalNotes').value;
    
    if (symptoms.length === 0) {
        showToast('Please select at least one symptom', 'warning');
        return;
    }
    
    // Show AI results box
    const aiResults = document.getElementById('aiResults');
    const aiLoading = document.getElementById('aiLoading');
    const aiContent = document.getElementById('aiContent');
    
    aiResults.classList.remove('d-none');
    aiLoading.classList.remove('d-none');
    aiContent.classList.add('d-none');
    
    // Simulate AI analysis (in production, call AI API)
    await analyzeSymptomsWithAI({
        patient_name: patientName,
        age: parseInt(age),
        gender: gender,
        symptoms: symptoms,
        medical_history: medicalHistory,
        additional_notes: additionalNotes
    });
});

// AI Analysis function
async function analyzeSymptomsWithAI(data) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // AI Knowledge Base for symptom analysis
    const aiKnowledgeBase = {
        'fever': {
            conditions: ['Viral Fever', 'Bacterial Infection', 'Flu'],
            tests: ['Complete Blood Count (CBC)', 'Blood Culture', 'Urinalysis'],
            recommendations: ['Rest and hydration', 'Antipyretics (Paracetamol)', 'Monitor temperature every 4 hours', 'Seek immediate care if fever exceeds 103°F']
        },
        'headache': {
            conditions: ['Tension Headache', 'Migraine', 'Sinus Headache'],
            tests: ['Blood Pressure Check', 'CT Scan (if severe)', 'Eye Examination'],
            recommendations: ['Rest in quiet, dark room', 'Hydration', 'Pain relievers', 'Stress management']
        },
        'cough': {
            conditions: ['Common Cold', 'Bronchitis', 'Pneumonia', 'COVID-19'],
            tests: ['Chest X-Ray', 'Sputum Culture', 'Pulse Oximetry'],
            recommendations: ['Stay hydrated', 'Honey and warm liquids', 'Cough suppressants', 'Avoid irritants']
        },
        'fatigue': {
            conditions: ['Anemia', 'Thyroid Disorder', 'Chronic Fatigue Syndrome', 'Depression'],
            tests: ['CBC', 'Thyroid Function Test', 'Vitamin B12 Level', 'Iron Studies'],
            recommendations: ['Adequate sleep (7-9 hours)', 'Balanced diet', 'Regular exercise', 'Stress reduction']
        },
        'chest_pain': {
            conditions: ['Angina', 'Myocardial Infarction', 'GERD', 'Anxiety'],
            tests: ['ECG', 'Cardiac Enzymes', 'Chest X-Ray', 'Echocardiogram'],
            recommendations: ['🚨 SEEK IMMEDIATE MEDICAL ATTENTION', 'Rest', 'Nitroglycerin if prescribed', 'Monitor vital signs']
        },
        'shortness_breath': {
            conditions: ['Asthma', 'COPD', 'Heart Failure', 'Pneumonia'],
            tests: ['Pulmonary Function Test', 'Chest X-Ray', 'ABG Analysis', 'ECG'],
            recommendations: ['Sit upright', 'Use inhaler if prescribed', 'Oxygen therapy if needed', 'Avoid triggers']
        },
        'abdominal_pain': {
            conditions: ['Gastritis', 'Appendicitis', 'Gallstones', 'IBS'],
            tests: ['Abdominal Ultrasound', 'CBC', 'Liver Function Test', 'CT Abdomen'],
            recommendations: ['BRAT diet', 'Avoid spicy foods', 'Stay hydrated', 'Pain management']
        },
        'dizziness': {
            conditions: ['Vertigo', 'Low Blood Pressure', 'Anemia', 'Dehydration'],
            tests: ['Blood Pressure Check', 'CBC', 'Blood Glucose', 'Inner Ear Examination'],
            recommendations: ['Sit or lie down immediately', 'Stay hydrated', 'Avoid sudden movements', 'Increase salt intake if BP low']
        }
    };
    
    // Analyze symptoms
    let allConditions = [];
    let allTests = [];
    let allRecommendations = [];
    let riskLevel = 'low';
    
    data.symptoms.forEach(symptom => {
        if (aiKnowledgeBase[symptom]) {
            allConditions = [...allConditions, ...aiKnowledgeBase[symptom].conditions];
            allTests = [...allTests, ...aiKnowledgeBase[symptom].tests];
            allRecommendations = [...allRecommendations, ...aiKnowledgeBase[symptom].recommendations];
            
            // High risk symptoms
            if (symptom === 'chest_pain' || symptom === 'shortness_breath') {
                riskLevel = 'high';
            } else if (symptom === 'fever' || symptom === 'abdominal_pain') {
                if (riskLevel !== 'high') riskLevel = 'medium';
            }
        }
    });
    
    // Remove duplicates
    allConditions = [...new Set(allConditions)];
    allTests = [...new Set(allTests)];
    allRecommendations = [...new Set(allRecommendations)];
    
    // Store AI response for later use
    window.currentAIResponse = {
        patient_name: data.patient_name,
        conditions: allConditions,
        tests: allTests,
        recommendations: allRecommendations,
        risk_level: riskLevel,
        symptoms: data.symptoms,
        timestamp: new Date().toISOString()
    };
    
    // Display results
    displayAIResults(window.currentAIResponse);
}

// Display AI results
function displayAIResults(response) {
    const aiLoading = document.getElementById('aiLoading');
    const aiContent = document.getElementById('aiContent');
    
    aiLoading.classList.add('d-none');
    aiContent.classList.remove('d-none');
    
    // Possible conditions
    const conditionsContainer = document.getElementById('possibleConditions');
    conditionsContainer.innerHTML = response.conditions.map((condition, index) => `
        <div class="status-badge ${index === 0 ? 'danger' : 'info'}" style="font-size: 0.95rem; padding: 0.5rem 1rem;">
            <i class="fas fa-${index === 0 ? 'exclamation-circle' : 'info-circle'}"></i>
            ${condition}
            ${index === 0 ? ' (Most Likely)' : ''}
        </div>
    `).join('');
    
    // Risk level
    const riskBadge = document.getElementById('riskLevel');
    riskBadge.className = `status-badge ${response.risk_level === 'high' ? 'danger' : response.risk_level === 'medium' ? 'warning' : 'info'}`;
    riskBadge.innerHTML = `
        <i class="fas fa-${response.risk_level === 'high' ? 'exclamation-triangle' : response.risk_level === 'medium' ? 'exclamation-circle' : 'check-circle'}"></i>
        ${capitalizeFirst(response.risk_level)} Risk
    `;
    
    // Suggested tests
    const testsContainer = document.getElementById('suggestedTests');
    testsContainer.innerHTML = response.tests.map(test => `
        <span class="status-badge info" style="font-size: 0.9rem;">
            <i class="fas fa-flask"></i> ${test}
        </span>
    `).join('');
    
    // Recommendations
    const recommendationsContainer = document.getElementById('recommendations');
    recommendationsContainer.innerHTML = response.recommendations.map(rec => `
        <div style="padding: 0.5rem 0; border-bottom: 1px solid rgba(0,0,0,0.05); display: flex; align-items: flex-start; gap: 0.5rem;">
            <i class="fas fa-check-circle" style="color: var(--secondary-color); margin-top: 2px;"></i>
            <span>${rec}</span>
        </div>
    `).join('');
    
    showToast('AI Analysis Complete!', 'success');
}

// Clear diagnosis form
function clearDiagnosisForm() {
    document.getElementById('aiDiagnosisForm').reset();
    document.getElementById('aiResults').classList.add('d-none');
    window.currentAIResponse = null;
}

// Create prescription from AI
function createPrescriptionFromAI() {
    if (!window.currentAIResponse) {
        showToast('No AI analysis available', 'warning');
        return;
    }
    
    openModal('newPrescriptionModal');
    
    // Pre-fill prescription form
    document.getElementById('rxPatientName').value = window.currentAIResponse.patient_name || '';
    document.getElementById('rxDiagnosis').value = window.currentAIResponse.conditions.slice(0, 2).join(', ');
    
    showToast('AI diagnosis transferred to prescription', 'success');
}

// Save diagnosis log
function saveDiagnosisLog() {
    if (!window.currentAIResponse) {
        showToast('No AI analysis to save', 'warning');
        return;
    }
    
    console.log('Saving diagnosis log:', window.currentAIResponse);
    showToast('Diagnosis saved to patient records', 'success');
}

// ========================================
// Prescription Functions
// ========================================

// Add medicine row
function addMedicine() {
    const container = document.getElementById('medicinesList');
    const newRow = document.createElement('div');
    newRow.className = 'medicine-item';
    newRow.style.cssText = 'display: grid; grid-template-columns: 2fr 1fr 1fr auto; gap: 0.5rem; margin-bottom: 0.5rem;';
    newRow.innerHTML = `
        <input type="text" class="form-input" placeholder="Medicine name" name="medicine_name[]">
        <input type="text" class="form-input" placeholder="Dosage" name="medicine_dosage[]">
        <input type="text" class="form-input" placeholder="Frequency" name="medicine_frequency[]">
        <button type="button" class="btn btn-outline btn-icon" onclick="removeMedicine(this)"><i class="fas fa-trash"></i></button>
    `;
    container.appendChild(newRow);
}

// Remove medicine row
function removeMedicine(button) {
    button.parentElement.remove();
}

// Prescription form handler
document.getElementById('prescriptionForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const patientName = document.getElementById('rxPatientName').value;
    const patientAge = document.getElementById('rxPatientAge').value;
    const diagnosis = document.getElementById('rxDiagnosis').value;
    const dosageInstructions = document.getElementById('rxDosageInstructions').value;
    const notes = document.getElementById('rxNotes').value;
    const followUp = document.getElementById('rxFollowUp').value;
    
    // Get medicines
    const medicineNames = document.querySelectorAll('input[name="medicine_name[]"]');
    const medicines = [];
    
    medicineNames.forEach((input, index) => {
        if (input.value) {
            medicines.push({
                name: input.value,
                dosage: document.querySelectorAll('input[name="medicine_dosage[]"]')[index].value,
                frequency: document.querySelectorAll('input[name="medicine_frequency[]"]')[index].value
            });
        }
    });
    
    if (medicines.length === 0) {
        showToast('Please add at least one medicine', 'warning');
        return;
    }
    
    // Generate prescription
    const prescription = {
        patient_name: patientName,
        patient_age: patientAge,
        diagnosis: diagnosis,
        medicines: medicines,
        dosage_instructions: dosageInstructions,
        notes: notes,
        follow_up: followUp,
        doctor_name: currentDoctor?.name || 'Dr. Sarah Johnson',
        date: new Date().toISOString()
    };
    
    console.log('Prescription:', prescription);
    
    // Generate PDF (in production)
    generatePrescriptionPDF(prescription);
    
    closeModal('newPrescriptionModal');
    showToast('Prescription created successfully!', 'success');
    loadPrescriptions();
});

// Generate prescription PDF
function generatePrescriptionPDF(prescription) {
    // In production, use a library like jsPDF or html2pdf
    console.log('Generating PDF for:', prescription);
    
    // Create printable view
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Prescription - ${prescription.patient_name}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; }
                .header { text-align: center; border-bottom: 3px solid #4F46E5; padding-bottom: 20px; margin-bottom: 30px; }
                .clinic-name { font-size: 24px; font-weight: bold; color: #4F46E5; }
                .doctor-name { font-size: 16px; color: #666; margin-top: 5px; }
                .patient-info { background: #f5f5f5; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
                .diagnosis { background: #e0e7ff; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
                .medicines { margin-bottom: 20px; }
                .medicine-item { padding: 10px; border-left: 3px solid #4F46E5; margin-bottom: 10px; background: #f9f9f9; }
                .instructions { background: #fef3c7; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
                .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 2px solid #ddd; }
                table { width: 100%; border-collapse: collapse; }
                td, th { padding: 8px; text-align: left; }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="clinic-name">🏥 MediAI Pro Clinic</div>
                <div class="doctor-name">${prescription.doctor_name}</div>
            </div>
            
            <div class="patient-info">
                <strong>Patient:</strong> ${prescription.patient_name} (${prescription.patient_age} years)<br>
                <strong>Date:</strong> ${new Date(prescription.date).toLocaleDateString()}
            </div>
            
            <div class="diagnosis">
                <strong>Diagnosis:</strong><br>
                ${prescription.diagnosis}
            </div>
            
            <div class="medicines">
                <strong>Prescribed Medications:</strong>
                ${prescription.medicines.map(m => `
                    <div class="medicine-item">
                        <strong>${m.name}</strong><br>
                        Dosage: ${m.dosage} | Frequency: ${m.frequency}
                    </div>
                `).join('')}
            </div>
            
            ${prescription.dosage_instructions ? `
            <div class="instructions">
                <strong>Instructions:</strong><br>
                ${prescription.dosage_instructions}
            </div>
            ` : ''}
            
            ${prescription.notes ? `
            <div class="instructions" style="background: #e0e7ff;">
                <strong>Notes:</strong><br>
                ${prescription.notes}
            </div>
            ` : ''}
            
            ${prescription.follow_up ? `
            <div class="instructions" style="background: #d1fae5;">
                <strong>Follow-up:</strong> ${new Date(prescription.follow_up).toLocaleDateString()}
            </div>
            ` : ''}
            
            <div class="footer">
                <p><em>This is a digital prescription generated by MediAI Pro</em></p>
                <p>Powered by AI • Secure • Compliant</p>
            </div>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// ========================================
// Consultation Functions
// ========================================

function startConsultation(appointmentId) {
    const appointment = {
        id: appointmentId,
        patient_name: 'Patient Name'
    };
    
    // Open prescription modal for this patient
    openModal('newPrescriptionModal');
    showToast('Consultation started. Create prescription.', 'info');
}

function viewConsultation(appointmentId) {
    showToast('Viewing consultation details...', 'info');
}

function viewPatientHistory(id) {
    alert('Medical History:\n\n📋 Past Diagnoses\n💊 Medication History\n🧪 Lab Results\n📅 Previous Appointments');
}

function viewPatientProfile(id) {
    alert('Patient Profile:\n\n👤 Personal Information\n📞 Contact Details\n🏥 Insurance Information\n📋 Medical History');
}

function openPrescriptionForPatient(patientName) {
    openModal('newPrescriptionModal');
    document.getElementById('rxPatientName').value = patientName;
}

function viewPrescription(id) {
    alert('Viewing prescription details...');
}

function downloadPrescription(id) {
    showToast('Downloading prescription PDF...', 'success');
}

console.log('🩺 Doctor Dashboard with AI Features Ready');
