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
        const mapLink = "https://www.google.com/maps/place/Paradise+Homestay+-+Lodging+and+Boarding+in+Pune/@18.4673857,73.8256573,17z/data=!4m10!3m9!1s0x3bc295c2aa0ada33:0x313743ede17f2e9b!5m3!1s2024-12-18!4m1!1i2!8m2!3d18.4673857!4d73.8282322!16s%2Fg%2F11y4gt0w_r?entry=ttu&g_ep=EgoyMDI0MTIwOC4wIKXMDSoASAFQAw%3D%3D"; // Example coordinates for San Francisco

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

