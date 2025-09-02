// Sample data for buses
const busData = [
    {
      name: "Abhiruchi Mall & Multiplex",
      departure: "07:00 AM",
      arrival: "11:00 PM",
      price: 500,
      seatsAvailable: 15,
      redirectUrl: "booking7.html"  // URL for the redirection
    },
    {
      name: "JVA Mall",
      departure: "1:00 PM",
      arrival: "5:30 PM",
      price: 450,
      seatsAvailable: 10,
      redirectUrl: "booking8.html"   // URL for the redirection
    },
    {
      name: "Paradise Homestay - Lodging and Boarding in Pun",
      departure: "3:00 PM",
      arrival: "7:30 PM",
      price: 550,
      seatsAvailable: 8,
      redirectUrl: "booking9.html"    // URL for the redirection
    },
    {
      name: "Abhiruchi Mall & Multiplex",
      departure: "07:00 AM",
      arrival: "11:00 PM",
      price: 500,
      seatsAvailable: 15,
      redirectUrl: "booking7.html"  // URL for the redirection
    },
    {
      name: "Abhiruchi Mall & Multiplex",
      departure: "07:00 AM",
      arrival: "11:00 PM",
      price: 500,
      seatsAvailable: 15,
      redirectUrl: "booking9.html"  // URL for the redirection
    },
    {
      name: "Abhiruchi Mall & Multiplex",
      departure: "07:00 AM",
      arrival: "11:00 PM",
      price: 500,
      seatsAvailable: 15,
      redirectUrl: "booking9.html"  // URL for the redirection
    },
    {
      name: "Abhiruchi Mall & Multiplex",
      departure: "07:00 AM",
      arrival: "11:00 PM",
      price: 500,
      seatsAvailable: 15,
      redirectUrl: "booking9.html"  // URL for the redirection
    },
    {
      name: "Abhiruchi Mall & Multiplex",
      departure: "07:00 AM",
      arrival: "11:00 PM",
      price: 500,
      seatsAvailable: 15,
      redirectUrl: "booking9.html"  // URL for the redirection
    },
    {
      name: "Abhiruchi Mall & Multiplex",
      departure: "07:00 AM",
      arrival: "11:00 PM",
      price: 500,
      seatsAvailable: 15,
      redirectUrl: "booking9.html"  // URL for the redirection
    },
  ];
  
  // Get reference to the container where the bus list will be rendered
  const busListContainer = document.getElementById("bus-list");
  
  // Function to render the bus list
  function renderBusList() {
    // Clear the container before rendering new content
    busListContainer.innerHTML = "";
    
    // Loop through the bus data and create HTML for each bus
    busData.forEach((bus, index) => {
      // Create a template string for each bus card
      const busCard = `
        <div class="bus-card">
          <div class="bus-info">
            <h3>${bus.name}</h3>
            <p>open: ${bus.departure} | close: ${bus.arrival} </p>
            <p>Price: ₹${bus.price} | Slots Available: ${bus.seatsAvailable}</p>
          </div>
          <div class="bus-actions">
            <button class="book-btn" onclick="redirectToPage(${index})" >Book Now</button>
          </div>
        </div>
      `;
      
      // Append the bus card to the container
      busListContainer.innerHTML += busCard;
    });
  }
  
  // Function to redirect to the specified page
  function redirectToPage(index) {
    window.location.href = busData[index].redirectUrl;
  }
  
  // Call the function to render the bus list on page load
  renderBusList();
  