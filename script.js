let selectedBodyPart = 'head';
let selectedSeverity = 'critical';

function selectBodyPart(part) {
    selectedBodyPart = part;
    const partNames = {
        'head': 'Cabeza',
        'chest': 'Tórax',
        'abdomen': 'Abdomen',
        'arm-left': 'Brazo Izquierdo',
        'arm-right': 'Brazo Derecho',
        'leg-left': 'Pierna Izquierda',
        'leg-right': 'Pierna Derecha'
    };
    document.getElementById('selectedBodyPart').textContent = partNames[part];
}

function selectSeverity(severity) {
    selectedSeverity = severity;
    // Remove selected class from all options
    document.querySelectorAll('.severity-option').forEach(option => {
        option.classList.remove('selected');
    });
    // Add selected class to clicked option
    event.target.closest('.severity-option').classList.add('selected');
}

function showInjuryModal() {
    document.getElementById('injuryModal').style.display = 'flex';
}

function showSendModal() {
    document.getElementById('sendModal').style.display = 'flex';
}

function showNotesModal() {
    alert('Funcionalidad de notas médicas en desarrollo...');
}

function showVitalsModal() {
    alert('Funcionalidad de signos vitales en desarrollo...');
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function saveInjury() {
    const injuryType = document.getElementById('injuryType').value;
    const description = document.getElementById('injuryDescription').value;
    
    if (!description) {
        alert('Por favor, describa la lesión');
        return;
    }

    alert(`Lesión guardada:\nTipo: ${injuryType}\nZona: ${selectedBodyPart}\nGravedad: ${selectedSeverity}`);
    closeModal('injuryModal');
}

function sendToHospital() {
    alert('¡Alerta enviada al hospital! El personal está siendo notificado.');
    closeModal('sendModal');
}

// Initialize first severity option as selected
document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('.severity-option').classList.add('selected');
    
    // Add click handlers for navigation items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            document.querySelectorAll('.nav-item').forEach(nav => {
                nav.classList.remove('active');
            });
            // Add active class to clicked item
            this.classList.add('active');
        });
    });
});