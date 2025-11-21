const timeSlots = ["09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","12:30 PM","02:00 PM","02:30 PM","03:00 PM","03:30 PM","04:00 PM","04:30 PM","05:00 PM","05:30 PM"];
let selectedSlot = '';

function generateSlots() {
  const container = document.getElementById('slots');
  container.innerHTML = '';
  timeSlots.forEach(slot => {
    const btn = document.createElement('div');
    btn.className = 'slot-btn';
    btn.textContent = slot;
    btn.onclick = () => {
      document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedSlot = slot;
    };
    container.appendChild(btn);
  });
}

function addToList(text) {
  const li = document.createElement('li');
  li.innerHTML = `<strong>${text}</strong>`;
  document.getElementById('appointmentList').prepend(li);
}

// ... baaki code same rahega, sirf yeh booking function replace kar do

document.getElementById('bookBtn').addEventListener('click', function () {
  const doctor = document.getElementById('doctorName').value;
  const patient = document.getElementById('patientName').value.trim();
  const date = document.getElementById('appointmentDate').value;

  if (!patient || !date || !selectedSlot) {
    alert('Patient name, date aur time slot select karo!');
    return;
  }

  // Add to list
  addToList(`${patient} → ${date} • ${selectedSlot} <br><small>${doctor}</small>`);

  // Generate Super Stylish PDF
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [100, 140]  // Pocket size slip
  });

  // Light background
  doc.setFillColor(250, 252, 255);
  doc.rect(0, 0, 100, 140, 'F');

  // Top Blue Header
  doc.setFillColor(30, 64, 175);
  doc.rect(0, 0, 100, 28, 'F');

  // Hospital Name (Center, White, Bold)
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('Dr. Abul Kalam Memorial Hospital', 50, 12, { align: 'center' });
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Shohratgarh, Siddharthnagar (U.P.)', 50, 20, { align: 'center' });

  // Doctor Name (Big & Bold – Sabse Upar Content mein)
  doc.setTextColor(30, 64, 175);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(doctor, 50, 40, { align: 'center' });

  // Divider Line
  doc.setDrawColor(30, 64, 175);
  doc.setLineWidth(0.8);
  doc.line(15, 48, 85, 48);

  // Patient Details
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('Patient Name:', 15, 62);
  doc.text('Date:', 15, 74);
  doc.text('Time:', 15, 86);

  // Values (Right Side)
  doc.setTextColor(30, 64, 175);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(14);
  doc.text(patient, 85, 62, { align: 'right' });
  doc.text(new Date(date).toLocaleDateString('en-IN'), 85, 74, { align: 'right' });

  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(selectedSlot, 85, 86, { align: 'right' });

  // Bottom Instructions
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.3);
  doc.line(15, 100, 85, 100);

  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.setFont('helvetica', 'italic');
  doc.text('Please arrive 10 minutes early', 15, 108);
  doc.text('Bring previous reports & ID proof', 15, 115);

  // Generated Time
  doc.setFontSize(8);
  doc.text('Generated: ' + new Date().toLocaleString('en-IN'), 15, 132);

  // Save PDF
  const filename = `${patient.split(' ')[0]}_${doctor.split(' ')[1]}_${date}_${selectedSlot.replace(/:/g,'').replace(' ','')}.pdf`;
  doc.save(filename);

  // Reset form
  document.getElementById('patientName').value = '';
  selectedSlot = '';
  document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));

  alert('Appointment Confirmed! Slip Downloaded');
});

window.onload = generateSlots;