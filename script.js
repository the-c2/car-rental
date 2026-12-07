// Select the contact form
const form = document.getElementById("contactForm");

// Select the response message
const response = document.getElementById("response");

// Handle form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validate all fields
    if (!name || !email || !subject || !message) {
        response.textContent = "Please complete all required fields.";
        return;
    }

    // Display success message
    response.textContent =
        "Thank you, " + name +
        "! Your message has been received in this demo.";

    // Clear the form
    form.reset();
});
