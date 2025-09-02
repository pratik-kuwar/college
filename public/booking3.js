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
        const mapLink = "https://www.google.com/maps/place/Commercial+Street,+Tasker+Town,+Shivaji+Nagar,+Bengaluru,+Karnataka+560001/@12.9822268,77.6057928,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae1689d24ec16d:0xb95d15d2169a107d!8m2!3d12.9822268!4d77.6083677!16s%2Fg%2F11bxfz11gp?entry=ttu&g_ep=EgoyMDI0MTIwOC4wIKXMDSoASAFQAw%3D%3D"; // Example coordinates for San Francisco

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

