# FoodPal - HTML/CSS/JavaScript Version

This is a converted version of the FoodPal React TypeScript application, now built with vanilla HTML, CSS, and JavaScript.

## Features

- **Multi-role Authentication**: Support for FoodPal users, Drivers, Volunteers, and Admins
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Client-side Routing**: Single-page application with smooth navigation
- **Form Validation**: Input validation and error handling
- **Toast Notifications**: User feedback for actions and errors
- **Modern UI**: Clean, professional design with dark theme

## File Structure

```
├── index.html          # Main HTML file with all pages
├── styles.css          # All CSS styles and design system
├── script.js           # JavaScript functionality and routing
└── README.md           # This file
```

## How to Use

1. **Open the Application**: Simply open `index.html` in any modern web browser
2. **Navigate**: Use the portal cards on the home page to access different login types
3. **Login**: Fill in the appropriate credentials for your role
4. **Dashboard**: After login, you'll be redirected to the dashboard

## Pages

- **Home Page**: Main landing page with portal selection
- **User Login**: For FoodPal users (donors/recipients)
- **Driver Login**: For delivery drivers
- **Volunteer Login**: For volunteers
- **Admin Login**: For administrators
- **Register**: New user registration
- **Dashboard**: User dashboard after login
- **404 Page**: Error page for invalid routes

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Features Implemented

### Authentication
- ✅ Multi-role login forms
- ✅ Password visibility toggle
- ✅ Remember me functionality
- ✅ Form validation
- ✅ Social login placeholders

### Navigation
- ✅ Client-side routing
- ✅ Browser history support
- ✅ Role-based navigation
- ✅ Active tab highlighting

### UI/UX
- ✅ Responsive design
- ✅ Dark theme
- ✅ Smooth animations
- ✅ Toast notifications
- ✅ Loading states
- ✅ Error handling

### Forms
- ✅ Input validation
- ✅ Password strength checking
- ✅ Email format validation
- ✅ Phone number validation
- ✅ Form submission handling

## Customization

### Colors
The color scheme is defined in CSS variables at the top of `styles.css`:

```css
:root {
    --primary: hsl(45, 93%, 47%);        /* Gold color */
    --background: hsl(45, 6%, 13%);      /* Dark background */
    --foreground: hsl(0, 0%, 98%);       /* Light text */
    /* ... more variables */
}
```

### Adding New Pages
1. Add the HTML structure to `index.html`
2. Add corresponding CSS styles to `styles.css`
3. Add routing logic to `script.js`

### Modifying Forms
1. Update the HTML form structure
2. Add validation logic in the JavaScript
3. Update the form submission handler

## Development Notes

- The application uses vanilla JavaScript with ES6+ features
- CSS uses modern features like CSS Grid and Flexbox
- No external dependencies required
- All functionality is self-contained

## Original React Features Converted

- ✅ React Router → Vanilla JS routing
- ✅ React state → JavaScript class properties
- ✅ React components → HTML templates
- ✅ Tailwind CSS → Custom CSS
- ✅ React hooks → Event listeners
- ✅ Form handling → Vanilla form events
- ✅ Toast notifications → Custom toast system

## License

© 2025 Aagaaram Foundation. All rights reserved.
