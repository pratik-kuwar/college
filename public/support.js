// Simple script to handle FAQ toggle
document.querySelectorAll('.faq-item h3').forEach(item => {
    item.addEventListener('click', () => {
        const content = item.nextElementSibling;
        content.style.display = content.style.display === 'none' || content.style.display === '' ? 'block' : 'none';
    });
});

// Form submission handler
document.getElementById('supportForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Simple form validation
    if (!name || !email || !subject || !message) {
        alert('Please fill out all fields.');
        return;
    }

    alert('Thank you for contacting us! We will get back to you soon.');
    this.reset();
});
