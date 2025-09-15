# Seedify - Aadhaar Seeding & Scholarship Awareness Portal

**Tagline:** Awareness today for tomorrow's access

A fully functional prototype website built with pure HTML, CSS, and JavaScript (no external frameworks) for Aadhaar seeding and scholarship awareness.

## 🚀 How to Run the Website

### Option 1: Using the Simple HTTP Server (Recommended)

1. **Prerequisites:** Make sure you have Node.js installed on your computer.

2. **Start the server:**
   ```bash
   node server.js
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

4. **To stop the server:** Press `Ctrl+C` in the terminal.

### Option 2: Using Python's Built-in Server (Alternative)

If you have Python 3 installed:

```bash
# For Python 3
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

If you have Python 2 installed:

```bash
# For Python 2
python -m SimpleHTTPServer 8000

# Then open http://localhost:8000 in your browser
```

### Option 3: Using File Protocol (Limited Functionality)

⚠️ **Note:** This method may have limitations with PDF viewing due to browser security restrictions.

1. Simply double-click on `index.html` file
2. Or open your browser and drag the `index.html` file into it

## 📁 Project Structure

```
seedify/
├── index.html              # Main HTML file
├── styles/
│   └── main.css            # All styling
├── scripts/
│   ├── main.js             # Core functionality
│   ├── chatbot.js          # AI chatbot features
│   └── accessibility.js   # Accessibility features
├── pdfs/
│   ├── seedify-guidelines.pdf     # Aadhaar seeding guidelines
│   ├── scholarship-details.pdf   # Scholarship information
│   └── dbt-poster.pdf            # DBT awareness poster
├── server.js               # Simple HTTP server
└── README.md              # This file
```

## ✨ Features

### Core Functionality
- **Multi-page Navigation:** Home, Guidelines, Scholarships, DBT Information, Status Check
- **PDF Integration:** View and download three integrated PDF documents
- **Responsive Design:** Works on desktop and mobile devices
- **Bilingual Support:** English and Hindi language options

### Interactive Elements
- **AI Chatbot:** Intelligent assistant for Aadhaar and scholarship queries
- **Status Tracking:** Check seeding and scholarship application status
- **Form Validation:** Built-in form validation with captcha
- **News Ticker:** Scrolling updates and announcements

### Accessibility Features
- **Dark Mode & High Contrast:** Visual accessibility options
- **Text-to-Speech:** Read page content aloud
- **Font Size Controls:** Adjustable text size
- **Dyslexia-Friendly Font:** Alternative font option
- **Keyboard Navigation:** Full keyboard accessibility
- **Screen Reader Support:** ARIA labels and semantic markup

## 🎯 Integrated PDFs

1. **Seedify Guidelines:** Complete guide for Aadhaar seeding process
2. **Scholarship Details:** Step-by-step scholarship application information
3. **DBT Poster:** Direct Benefit Transfer awareness material

## 📱 Browser Compatibility

- ✅ Modern browsers (Chrome, Firefox, Safari, Edge)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ⚠️ Internet Explorer (limited support)

## 🔧 Technical Details

- **Pure HTML5:** Semantic markup for accessibility
- **Modern CSS3:** Flexbox, Grid, and custom properties
- **Vanilla JavaScript:** No external dependencies
- **PDF.js:** Built-in browser PDF support (no external library needed)
- **Local Storage:** Saves user preferences

## 🌐 Usage Scenarios

### For Citizens
- Learn about Aadhaar seeding requirements
- Check scholarship eligibility and status
- Access DBT information
- Download official guidelines

### For Administrators
- Share standardized information
- Track user engagement (with analytics integration)
- Provide multilingual support
- Ensure accessibility compliance

## 📞 Support Information

- **Email:** support@seedify.gov.in
- **Phone:** 1800-123-4567
- **Hours:** Monday-Friday, 9 AM - 6 PM

## 🔒 Privacy & Security

- No external API calls in this prototype
- Local storage only for user preferences
- No personal data transmission
- HTTPS recommended for production deployment

## 🎨 Customization

The website uses CSS custom properties (variables) for easy theming:

```css
:root {
    --primary-color: hsl(220, 91%, 42%);
    --secondary-color: hsl(215, 20%, 55%);
    --accent-color: hsl(160, 84%, 39%);
    /* More variables available in styles/main.css */
}
```

## 📝 Notes

- This is a prototype version for demonstration purposes
- PDF viewing requires a modern browser with PDF support
- For production use, integrate with actual government APIs
- Add proper authentication and database integration as needed

---

**Built with ❤️ for digital inclusion and awareness**