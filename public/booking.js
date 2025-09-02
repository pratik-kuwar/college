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
        const mapLink = "https://www.google.com/maps/place/Phoenix+Market+City+-+Pay+%26+Park,/@19.0859768,72.8236163,13z/data=!4m10!1m2!2m1!1sMarket+City+-+Pay+%26+Park!3m6!1s0x3be7c96f88cd493f:0x6ed0fc8a6f5aa6da!8m2!3d19.0859746!4d72.8895289!15sChhNYXJrZXQgQ2l0eSAtIFBheSAmIFBhcmtaGCIWbWFya2V0IGNpdHkgcGF5ICYgcGFya5IBFHB1YmxpY19wYXJraW5nX3NwYWNl4AEA!16s%2Fg%2F11gnp31h6v?entry=ttu&g_ep=EgoyMDI0MTIwOC4wIKXMDSoASAFQAw%3D%3D"; // Example coordinates for San Francisco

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

