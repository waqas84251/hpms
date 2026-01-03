/**
 * Hospital Patient Management System - Frontend JavaScript
 * Handles user interactions and API communication with Python backend
 */

// API Configuration
const API_BASE_URL = 'http://localhost:5000';

// DOM Elements
const patientForm = document.getElementById('patientForm');
const patientTypeSelect = document.getElementById('patientType');
const severityGroup = document.getElementById('severityGroup');
const severityInput = document.getElementById('severity');
const serveNextBtn = document.getElementById('serveNextBtn');
const viewListBtn = document.getElementById('viewListBtn');
const alertContainer = document.getElementById('alertContainer');

// Stats Elements
const totalWaitingEl = document.getElementById('totalWaiting');
const emergencyCountEl = document.getElementById('emergencyCount');
const normalCountEl = document.getElementById('normalCount');
const emergencyBadgeEl = document.getElementById('emergencyBadge');
const normalBadgeEl = document.getElementById('normalBadge');

// List Elements
const emergencyListEl = document.getElementById('emergencyList');
const normalListEl = document.getElementById('normalList');

// Modal Elements
const waitingListModal = document.getElementById('waitingListModal');
const closeModalBtn = document.querySelector('.close-modal');
const waitingListTableBody = document.getElementById('waitingListTableBody');

/**
 * Show/Hide severity field based on patient type
 */
patientTypeSelect.addEventListener('change', function() {
    if (this.value === 'emergency') {
        severityGroup.style.display = 'block';
        severityInput.required = true;
    } else {
        severityGroup.style.display = 'none';
        severityInput.required = false;
        severityInput.value = '';
    }
});

/**
 * Display alert message
 */
function showAlert(message, type = 'info') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    alertContainer.appendChild(alert);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        alert.style.opacity = '0';
        setTimeout(() => alert.remove(), 300);
    }, 5000);
}

/**
 * Update statistics display
 */
async function updateStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/stats`);
        const data = await response.json();
        
        if (data.success) {
            totalWaitingEl.textContent = data.total_patients;
            emergencyCountEl.textContent = data.emergency_count;
            normalCountEl.textContent = data.normal_count;
            emergencyBadgeEl.textContent = data.emergency_count;
            normalBadgeEl.textContent = data.normal_count;
        }
    } catch (error) {
        console.error('Error updating stats:', error);
    }
}

/**
 * Get severity badge class based on severity level
 */
function getSeverityBadgeClass(severity) {
    if (severity >= 8) return 'severity-critical';
    if (severity >= 5) return 'severity-high';
    return 'severity-medium';
}

/**
 * Create patient card HTML
 */
function createPatientCard(patient, queueType) {
    const card = document.createElement('div');
    card.className = `patient-item ${queueType.toLowerCase()}`;
    
    let severityBadge = '';
    if (patient.severity) {
        const badgeClass = getSeverityBadgeClass(patient.severity);
        severityBadge = `<span class="severity-badge ${badgeClass}">Severity: ${patient.severity}/10</span>`;
    }
    
    card.innerHTML = `
        <div class="patient-header">
            <span class="patient-id">${patient.patient_id}</span>
            ${severityBadge}
        </div>
        <div class="patient-details">
            <div class="detail-item">
                <span class="detail-label">Name</span>
                <span class="detail-value">${patient.name}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Age</span>
                <span class="detail-value">${patient.age} years</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Type</span>
                <span class="detail-value">${patient.patient_type}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Arrival Time</span>
                <span class="detail-value">${patient.timestamp}</span>
            </div>
        </div>
    `;
    
    return card;
}

/**
 * Update waiting lists display
 */
async function updateWaitingLists() {
    try {
        const response = await fetch(`${API_BASE_URL}/waiting_list`);
        const data = await response.json();
        
        if (data.success) {
            // Update Emergency List
            if (data.emergency_patients.length > 0) {
                emergencyListEl.innerHTML = '';
                data.emergency_patients.forEach(patient => {
                    const card = createPatientCard(patient, 'emergency');
                    emergencyListEl.appendChild(card);
                });
            } else {
                emergencyListEl.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-icon">🏥</div>
                        <p>No emergency patients waiting</p>
                    </div>
                `;
            }
            
            // Update Normal List
            if (data.normal_patients.length > 0) {
                normalListEl.innerHTML = '';
                data.normal_patients.forEach(patient => {
                    const card = createPatientCard(patient, 'normal');
                    normalListEl.appendChild(card);
                });
            } else {
                normalListEl.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-icon">👥</div>
                        <p>No normal patients waiting</p>
                    </div>
                `;
            }
            
            // Update stats
            await updateStats();
        }
    } catch (error) {
        console.error('Error updating waiting lists:', error);
        showAlert('Error connecting to server. Please ensure the backend is running.', 'error');
    }
}

/**
 * Handle form submission - Add Patient
 */
patientForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData(patientForm);
    const patientData = {
        name: formData.get('name'),
        age: formData.get('age'),
        patient_type: formData.get('patient_type')
    };
    
    // Add severity if emergency patient
    if (patientData.patient_type === 'emergency') {
        patientData.severity = formData.get('severity');
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/add_patient`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(patientData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showAlert(data.message, 'success');
            patientForm.reset();
            severityGroup.style.display = 'none';
            await updateWaitingLists();
        } else {
            showAlert(data.message, 'error');
        }
    } catch (error) {
        console.error('Error adding patient:', error);
        showAlert('Error connecting to server. Please ensure the backend is running on port 5000.', 'error');
    }
});

/**
 * Handle Serve Next Patient
 */
serveNextBtn.addEventListener('click', async function() {
    try {
        const response = await fetch(`${API_BASE_URL}/serve_next`);
        const data = await response.json();
        
        if (data.success) {
            const queueType = data.queue_type === 'Emergency' ? '🚨 Emergency' : '👤 Normal';
            showAlert(`${queueType} - ${data.message}`, 'success');
            await updateWaitingLists();
        } else {
            showAlert(data.message, 'error');
        }
    } catch (error) {
        console.error('Error serving patient:', error);
        showAlert('Error connecting to server. Please ensure the backend is running.', 'error');
    }
});

/**
 * Handle View Waiting List
 */
viewListBtn.addEventListener('click', async function() {
    await openWaitingListModal();
});

/**
 * Open Waiting List Modal and Populate Table
 */
async function openWaitingListModal() {
    try {
        const response = await fetch(`${API_BASE_URL}/waiting_list`);
        const data = await response.json();
        
        if (data.success) {
            waitingListTableBody.innerHTML = '';
            
            // Combine and sort patients if needed, or just display as received
            // Display Emergency Patients first
            data.emergency_patients.forEach(patient => {
                const row = createPatientTableRow(patient);
                waitingListTableBody.appendChild(row);
            });
            
            // Display Normal Patients
            data.normal_patients.forEach(patient => {
                const row = createPatientTableRow(patient);
                waitingListTableBody.appendChild(row);
            });
            
            if (data.total_waiting === 0) {
                waitingListTableBody.innerHTML = `
                    <tr>
                        <td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-muted);">
                            No patients currently waiting
                        </td>
                    </tr>
                `;
            }
            
            // Show Modal
            waitingListModal.classList.add('show');
            waitingListModal.style.display = 'flex';
        }
    } catch (error) {
        console.error('Error fetching waiting list for modal:', error);
        showAlert('Error fetching waiting list', 'error');
    }
}

/**
 * Create Table Row for Patient
 */
function createPatientTableRow(patient) {
    const tr = document.createElement('tr');
    
    let severityHtml = '-';
    if (patient.severity) {
        const badgeClass = getSeverityBadgeClass(patient.severity);
        severityHtml = `<span class="badge ${badgeClass} severity-badge">Severity: ${patient.severity}</span>`;
    }
    
    tr.innerHTML = `
        <td class="patient-id">${patient.patient_id}</td>
        <td>${patient.name}</td>
        <td>${patient.age}</td>
        <td>
            <span class="badge ${patient.patient_type === 'Emergency' ? 'badge-emergency' : 'badge-normal'}">
                ${patient.patient_type}
            </span>
        </td>
        <td>${severityHtml}</td>
        <td>${patient.timestamp}</td>
    `;
    
    return tr;
}

/**
 * Close Modal Logic
 */
function closeWaitingListModal() {
    waitingListModal.classList.remove('show');
    setTimeout(() => {
        waitingListModal.style.display = 'none';
    }, 300);
}

closeModalBtn.addEventListener('click', closeWaitingListModal);

// Close on outside click
window.addEventListener('click', (e) => {
    if (e.target === waitingListModal) {
        closeWaitingListModal();
    }
});

/**
 * Initialize - Load waiting lists on page load
 */
document.addEventListener('DOMContentLoaded', async function() {
    console.log('Hospital Patient Management System - Frontend Loaded');
    console.log('Connecting to backend at:', API_BASE_URL);
    
    // Initial load of waiting lists
    await updateWaitingLists();
    
    // Auto-refresh every 10 seconds
    setInterval(updateWaitingLists, 10000);
});

/**
 * Form validation - Prevent invalid submissions
 */
patientForm.addEventListener('input', function(e) {
    const ageInput = document.getElementById('patientAge');
    
    // Validate age
    if (ageInput.value && (ageInput.value < 1 || ageInput.value > 150)) {
        ageInput.setCustomValidity('Age must be between 1 and 150');
    } else {
        ageInput.setCustomValidity('');
    }
    
    // Validate severity
    if (severityInput.value && (severityInput.value < 1 || severityInput.value > 10)) {
        severityInput.setCustomValidity('Severity must be between 1 and 10');
    } else {
        severityInput.setCustomValidity('');
    }
});
