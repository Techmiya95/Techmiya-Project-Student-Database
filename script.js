// Get form and message elements
const form = document.getElementById('erpForm');
const message = document.getElementById('message');

// ⚠️ Replace this with YOUR actual Google Apps Script Web App URL
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx1mfo0325golsVBKlg1JI6qXW8gZa9FirE4McsCZV-MqgiQv8hq29u4ZYGoPSBAWfFhQ/exec";

form.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevent normal form submission

  // Collect form data into an object
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  // Send the data to Google Apps Script (which writes to Google Sheet)
  fetch(SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors', // Required for Google Apps Script public endpoints
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  .then(() => {
    // Show success message
    
    alert("Form Submitted Successfully")


    // Reset the form
    form.reset();
  })
  .catch((error) => {
    console.error('Error!', error);
    message.textContent = "❌ Error submitting form.";
    message.style.color = "red";
  });
});
