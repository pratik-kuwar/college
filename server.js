const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');
const session = require('express-session'); // Session management

const app = express();
const port = 5001;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json()); // To parse JSON payload
app.use(express.static('public'));

// Configure session
app.use(session({
    secret: 'your-secret-key', // Change this to a secure, random value
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 } // Session lasts 1 hour
}));

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/userDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => console.log('Connected to MongoDB'));

// ==================== User Schema and Routes ====================

// Define a user schema
const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    password: { type: String, required: true }
});

// Create a model based on the schema
const User = mongoose.model('User', userSchema);

// Handle registration
app.post('/register', async (req, res) => {
    const { username, password } = req.body;

    try {
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.send('User already exists. Please <a href="/">login</a>.');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, password: hashedPassword });
        await newUser.save();

        res.send('Registration successful! <a href="/">Login here</a>.');
    } catch (error) {
        res.status(500).send('Error registering user.');
    }
});

// Handle login
app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.send('Invalid username or password. <a href="/">Try again</a>.');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            req.session.user = user;  // Save user data in session
            res.redirect('/home');     // Redirect to home page after login
        } else {
            res.send('Invalid username or password. <a href="/">Try again</a>.');
        }
    } catch (error) {
        res.status(500).send('Error logging in.');
    }
});

// Protected home route
app.get('/home', (req, res) => {
    if (!req.session.user) {
        return res.redirect('/'); // Redirect to login if not authenticated
    }
    res.sendFile(__dirname + '/public/college4.html'); // Send the home page file
});

// Handle logout
app.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).send('Error logging out.');
        }
        res.redirect('/'); // Redirect to login page after logout
    });
});

// ==================== Payment Schema and Routes ====================

// Define payment schema
const paymentSchema = new mongoose.Schema({
    user: String,          // User's name or ID
    seats: [String],       // Array of selected seats
    amount: Number,        // Total amount
    paymentMethod: String, // Payment method: 'credit', 'upi', 'netbanking'
    cardNumber: String,    // Optional: Card Number
    upiId: String,         // Optional: UPI ID
    bank: String,          // Optional: Bank name
    paymentDate: { type: Date, default: Date.now }
});

const Payment = mongoose.model('Payment', paymentSchema);

// Payment route
app.post('/api/payment', async (req, res) => {
    if (!req.session.user) {
        return res.status(401).send('Unauthorized. Please log in to make a payment.');
    }

    const { seats, amount, paymentMethod, cardNumber, upiId, bank } = req.body;

    try {
        // Save payment details in the database
        const newPayment = new Payment({
            user: req.session.user.username, // Fetch username from session
            seats,
            amount,
            paymentMethod,
            cardNumber,
            upiId,
            bank
        });

        await newPayment.save();
        res.status(200).json({ message: 'Payment successful!', payment: newPayment });
    } catch (err) {
        res.status(500).json({ error: 'Payment processing failed. Please try again.' });
    }
});

// ==================== Start Server ====================
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
