// Wait for DOM content to load
document.addEventListener('DOMContentLoaded', () => {
    const paymentTypeSelect = document.getElementById('paymentType');
    const paymentDetails = document.getElementById('paymentDetails');
    const payBtn = document.getElementById('payBtn');

    // Mocked seat selection and amount details (dynamic in real case)
    const selectedSeats = ['G7', 'G8'];
    const totalAmount = 500;
    const seatOwnerName = 'Sarthak';

    // Function to update payment details based on payment mode
    const updatePaymentMode = (mode) => {
        paymentDetails.innerHTML = ''; // Clear previous input fields
        if (mode === 'credit') {
            paymentDetails.innerHTML = `
                <input type="text" id="cardNumber" placeholder="Card Number" required>
                <input type="text" id="cardName" placeholder="Name on Card" required>
                <input type="text" id="expiry" placeholder="MM/YY" required>
                <input type="password" id="cvv" placeholder="CVV" required>
            `;
        } else if (mode === 'upi') {
            paymentDetails.innerHTML = `
                <input type="text" id="upiId" placeholder="Enter UPI ID" required>
            `;
        } else if (mode === 'netbanking') {
            paymentDetails.innerHTML = `
                <select id="bankSelect" required>
                    <option value="">Select Your Bank</option>
                    <option value="hdfc">HDFC Bank</option>
                    <option value="sbi">State Bank of India</option>
                    <option value="icici">ICICI Bank</option>
                </select>
            `;
        }
    };

    // Initialize payment details on page load
    updatePaymentMode(paymentTypeSelect.value);
    paymentTypeSelect.addEventListener('change', (e) => updatePaymentMode(e.target.value));

    // Handle Pay Button Click
    payBtn.addEventListener('click', async () => {
        const paymentMethod = paymentTypeSelect.value;

        // Prepare payment data object
        let paymentData = {
            user: seatOwnerName,    // Replace with logged-in user's name
            seats: selectedSeats,   // Selected seats
            amount: totalAmount,    // Total payment amount
            paymentMethod: paymentMethod
        };

        // Add specific fields based on payment method
        if (paymentMethod === 'credit') {
            paymentData.cardNumber = document.getElementById('cardNumber').value;
            paymentData.cardName = document.getElementById('cardName').value;
            paymentData.expiry = document.getElementById('expiry').value;
            paymentData.cvv = document.getElementById('cvv').value;
        } else if (paymentMethod === 'upi') {
            paymentData.upiId = document.getElementById('upiId').value;
        } else if (paymentMethod === 'netbanking') {
            paymentData.bank = document.getElementById('bankSelect').value;
        }

        // Validate mandatory fields (basic client-side validation)
        if (!paymentData.paymentMethod || !paymentData.amount || !paymentData.seats.length) {
            alert('Please fill all required fields.');
            return;
        }

        try {
            // Send payment data to the backend
            const response = await fetch('http://localhost:5001/api/payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(paymentData),
                credentials: 'include' // To include session cookies
            });

            const result = await response.json();

            // Handle response
            if (response.ok) {
                alert('Payment Successful! Thank you.');
                console.log('Payment Response:', result);
                // Optionally, redirect to success page
                window.location.href = '/payment-success.html';
            } else {
                alert(`Payment Failed: ${result.error || 'Please try again.'}`);
                console.error('Error:', result);
            }
        } catch (error) {
            console.error('Error submitting payment:', error);
            alert('An error occurred while processing your payment. Please try again.');
        }
    });
});
