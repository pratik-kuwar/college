const seats = document.querySelectorAll('.seat:not(.occupied)');
const selectedSeatsDisplay = document.getElementById('selected-seats');
const totalPriceDisplay = document.getElementById('total-price');
const seatPrice = 150; // Price per seat

let selectedSeats = [];

// Function to handle seat selection
seats.forEach(seat => {
    seat.addEventListener('click', () => {
        const seatNumber = seat.getAttribute('data-seat');

        // Toggle seat selection
        if (seat.classList.contains('selected')) {
            seat.classList.remove('selected');
            selectedSeats = selectedSeats.filter(s => s !== seatNumber);
        } else {
            seat.classList.add('selected');
            selectedSeats.push(seatNumber);
        }

        updateBookingSummary();
    });
});

// Function to update the seat selection summary
function updateBookingSummary() {
    selectedSeatsDisplay.textContent = selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None';
    totalPriceDisplay.textContent = selectedSeats.length * seatPrice;
}

// Function to handle seat booking
function bookSeats() {
    if (selectedSeats.length == 0) {
        alert('Please select at least one seat to book.');
        return;
    }
    else {
        window.location.assign("payment.html")
    }
}
        const mapLink = "https://www.google.com/maps/place/Charminar+limited+parking/@17.3593586,78.4672478,14.84z/data=!4m6!3m5!1s0x3bcb971004dc7c09:0x9e71528996bd2ad9!8m2!3d17.360881!4d78.4714549!16s%2Fg%2F11y1htbqfx?entry=ttu&g_ep=EgoyMDI0MTIwOC4wIKXMDSoASAFQAw%3D%3D"; // Example coordinates for San Francisco

        // Assigning the onclick function dynamically
        document.getElementById("direction").onclick = function () {
            window.open(mapLink, "_blank"); // Opens the link in a new tab
        }
    
    // Mark selected seats as occupied
    selectedSeats.forEach(seatNumber => {
        const seat = document.querySelector(`.seat[data-seat="${seatNumber}"]`);
        seat.classList.remove('selected');
        seat.classList.add('occupied');
    });

    // Reset the selection
    selectedSeats = [];
    updateBookingSummary();

