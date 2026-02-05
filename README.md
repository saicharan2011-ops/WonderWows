# WanderWows - Travel Accommodation Platform

A modern, responsive web application for discovering and managing travel accommodations. Built with Node.js, Express, MongoDB, and EJS templating.

## 🌟 Features

### ✨ User Experience
- **Beautiful Home Page** with hero section and featured listings
- **Advanced Search & Filter** functionality with real-time results
- **Responsive Design** that works on all devices
- **Interactive Image Galleries** with modal views
- **Smooth Animations** and hover effects
- **Flash Messages** for user feedback

### 🏠 Listings Management
- **Create New Listings** with comprehensive forms
- **Edit Existing Listings** with pre-filled data
- **Delete Listings** with confirmation
- **View Detailed Listings** with amenities and location info
- **Search by Title, Location, or Country**
- **Filter by Price Range and Country**
- **Sort by Title, Price, or Location**

### 🎨 Modern UI/UX
- **Material Design** inspired interface
- **Custom CSS Variables** for consistent theming
- **Bootstrap 5** integration
- **Font Awesome** icons
- **Google Fonts** (Plus Jakarta Sans)
- **Gradient Backgrounds** and modern styling

### 🔧 Technical Features
- **MongoDB** database with Mongoose ODM
- **Express.js** server with middleware
- **EJS** templating with layouts
- **Session Management** with express-session
- **Flash Messages** with connect-flash
- **Form Validation** (client-side and server-side)
- **Error Handling** with custom 404 page

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd maj
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB**
   - Make sure MongoDB is running on your local machine
   - Or update the connection string in `app.js` for MongoDB Atlas

4. **Initialize sample data** (optional)
   ```bash
   node init/index.js
   ```

5. **Start the application**
   ```bash
   npm start
   # or
   node app.js
   ```

6. **Visit the application**
   Open your browser and go to `http://localhost:8000`

## 📁 Project Structure

```
maj/
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── models/
│   └── listing.js         # MongoDB schema for listings
├── views/
│   ├── layouts/
│   │   └── boilerplate.ejs # Main layout template
│   ├── includes/
│   │   ├── navbar.ejs     # Navigation component
│   │   └── footer.ejs     # Footer component
│   ├── listings/
│   │   ├── index.ejs      # Listings listing page
│   │   ├── show.ejs       # Individual listing page
│   │   ├── new.ejs        # Create listing form
│   │   └── edit.ejs       # Edit listing form
│   ├── home.ejs           # Home page
│   └── error.ejs          # 404 error page
├── public/
│   ├── css/
│   │   └── style.css      # Custom styles
│   └── js/
│       └── script.js      # Client-side JavaScript
└── init/
    ├── data.js            # Sample data
    └── index.js           # Data initialization script
```

## 🎯 Key Features Explained

### Search & Filter System
- **Real-time Search**: As you type, results update instantly
- **Multiple Filters**: Filter by country and price range
- **Smart Sorting**: Sort by title, price (low to high, high to low), or location
- **No Results Handling**: User-friendly message when no results found

### Form Validation
- **Client-side Validation**: Immediate feedback as users type
- **Server-side Validation**: Secure validation on form submission
- **Visual Feedback**: Green checkmarks for valid fields, red for invalid
- **Custom Error Messages**: Helpful, specific error messages

### Responsive Design
- **Mobile-first Approach**: Optimized for mobile devices
- **Flexible Grid System**: Adapts to different screen sizes
- **Touch-friendly Interface**: Large buttons and touch targets
- **Optimized Images**: Responsive images that scale properly

## 🛠️ Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Templating**: EJS with ejs-mate
- **Styling**: Bootstrap 5, Custom CSS
- **Icons**: Font Awesome 6
- **Fonts**: Google Fonts (Plus Jakarta Sans)
- **Session Management**: express-session, connect-flash

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Design System

### Colors
- **Primary**: #fe424d (Red)
- **Secondary**: #2c3e50 (Dark Blue)
- **Accent**: #3498db (Blue)
- **Text**: #2c3e50 (Dark Blue)
- **Light Gray**: #f8f9fa

### Typography
- **Font Family**: Plus Jakarta Sans
- **Weights**: 200-800
- **Sizes**: Responsive scaling

## 🚀 Future Enhancements

- [ ] User Authentication & Authorization
- [ ] User Reviews & Ratings
- [ ] Booking System
- [ ] Payment Integration
- [ ] Image Upload & Management
- [ ] Advanced Search Filters
- [ ] Email Notifications
- [ ] Admin Dashboard
- [ ] API Endpoints
- [ ] Mobile App

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

Created with ❤️ for the travel community.

---

**Happy Traveling! 🌍✈️**
