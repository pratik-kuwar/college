// Simple form validation for the search bar
document.querySelector('.search-bar').addEventListener('submit', function (e) {
    e.preventDefault();
    const searchInput = document.getElementById('search-input').value.trim();
    if (searchInput == 'pune' ) {  
        window.location.assign("1.html")
    } 
    if (searchInput == 'nandurbar','NANDURBAR' ) {  
        window.location.assign("1.html")
    }
});
function func(){
    {
        window.location.assign("booking.html")
    }
  }
  
   function location2(){
    {
        window.location.assign("booking2.html")
    }
   }
   function location3(){
    {
        window.location.assign("booking3.html")
    }
   }
   function location4(){
    {
        window.location.assign("booking4.html")
    }
   }
   function location5(){
    {
        window.location.assign("booking5.html")
    }
   }
   app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
  
    if (user && user.password === password) { // Use hashing in production
      req.session.userId = user._id;  // Store user ID in the session
      req.session.username = user.username;
      res.redirect('/home');
    } else {
      res.status(401).send('Invalid credentials');
    }
  });
  function isAuthenticated(req, res, next) {
    if (req.session.userId) {
      next();
    } else {
      res.redirect('/login');
    }
  }
  app.get('/home', isAuthenticated, async (req, res) => {
    const user = await User.findById(req.session.userId);
    res.render('home', { username: user.username, history: user.history });
  });
  