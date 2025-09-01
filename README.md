# 🔗 URL Shortener Web App

A modern, beautiful React-based URL shortening application built with Material-UI that allows users to shorten multiple URLs simultaneously with custom validity periods and shortcodes.

## ✨ Features

- **Multi-URL Shortening**: Shorten up to 5 URLs at once
- **Custom Shortcodes**: Option to provide custom shortcodes (3-10 characters, alphanumeric)
- **Validity Control**: Set custom expiration times (defaults to 30 minutes)
- **Beautiful UI**: Modern Material-UI design with smooth animations
- **Statistics Dashboard**: Comprehensive analytics and click tracking
- **Responsive Design**: Works perfectly on all devices
- **Client-Side Routing**: Handles redirects seamlessly
- **Logging Integration**: Comprehensive logging middleware integration

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd frontend_test_submission
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
frontend_test_submission/
├── public/                 # Static assets
├── src/
│   ├── App.js             # Main application component
│   ├── App.css            # Application-specific styles
│   ├── index.js           # Application entry point
│   └── index.css          # Global styles
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## 🎨 UI Components

### Main Features
- **URL Shortener Form**: Clean, intuitive form for entering URLs
- **Results Display**: Beautiful cards showing shortened URLs with copy functionality
- **Statistics Page**: Comprehensive analytics dashboard
- **Navigation**: Modern app bar with smooth transitions

### Design Elements
- **Material-UI Components**: Professional, accessible UI components
- **Gradient Backgrounds**: Subtle gradients for visual appeal
- **Hover Effects**: Interactive elements with smooth animations
- **Responsive Grid**: Adapts to all screen sizes
- **Color Scheme**: Professional blue-based theme with proper contrast

## 🔧 Configuration

### Proxy Settings
The app is configured to proxy API requests to `http://20.244.56.144` for the logging service.

### Logging Integration
- **Client ID**: `c6e963d0-44da-a69b-5d0c42ab909f`
- **Client Secret**: `FCbabxkGPsDeFQKN`
- **Endpoint**: `/evaluation-service/logs`

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-featured experience with side-by-side layouts
- **Tablet**: Adaptive layouts with optimized spacing
- **Mobile**: Touch-friendly interface with stacked layouts

## 🎯 Key Requirements Met

✅ **React Application**: Built entirely with React and modern hooks
✅ **Material-UI Only**: Uses Material-UI components exclusively
✅ **Multi-URL Support**: Handles up to 5 URLs simultaneously
✅ **Custom Shortcodes**: Optional custom shortcode input
✅ **Validity Control**: Custom expiration times with 30-minute default
✅ **Client-Side Validation**: Comprehensive input validation
✅ **Logging Integration**: Extensive logging middleware usage
✅ **Statistics Display**: Detailed analytics and click tracking
✅ **Client-Side Routing**: Handles redirects without page reloads
✅ **Error Handling**: User-friendly error messages and validation
✅ **Local Storage**: Persists data across sessions

## 🚀 Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run test suite
- `npm eject` - Eject from Create React App

## 🌟 Features in Detail

### URL Shortening
- **Input Validation**: Ensures valid URL format and parameters
- **Shortcode Generation**: Automatic unique shortcode generation
- **Custom Shortcodes**: User-defined shortcodes with validation
- **Batch Processing**: Handle multiple URLs efficiently

### User Experience
- **Loading States**: Visual feedback during processing
- **Success Messages**: Clear confirmation of successful operations
- **Error Handling**: Helpful error messages with suggestions
- **Copy to Clipboard**: One-click copying of shortened URLs

### Analytics
- **Click Tracking**: Monitor URL performance
- **Geographic Data**: Track user locations
- **Source Attribution**: Identify traffic sources
- **Time-based Analysis**: View trends over time

## 🔒 Security Features

- **Input Sanitization**: Prevents XSS and injection attacks
- **URL Validation**: Ensures only valid URLs are processed
- **Client-Side Validation**: Reduces server load and improves UX
- **Secure Logging**: Encrypted communication with logging service

## 📊 Performance Optimizations

- **Lazy Loading**: Components load only when needed
- **Optimized Rendering**: Efficient React rendering patterns
- **Local Storage**: Reduces API calls for better performance
- **Responsive Images**: Optimized for different screen densities

## 🤝 Contributing

This is a test submission project. For questions or issues, please refer to the project requirements documentation.

## 📄 License

This project is created for evaluation purposes as part of the Campus Hiring Evaluation - Pre-Test Setup.

---

**Built with ❤️ using React and Material-UI**
