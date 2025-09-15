// Accessibility Features
let currentFontSize = 16;
let isDarkMode = false;
let isHighContrast = false;
let isDyslexiaFont = false;
let isInverted = false;
let linksHighlighted = false;

// Text-to-Speech functionality
let speechSynthesis = window.speechSynthesis;
let isReading = false;

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
    
    // Save preference
    localStorage.setItem('seedify-dark-mode', isDarkMode);
    
    // Update button text
    const btn = document.querySelector('[onclick="toggleDarkMode()"]');
    if (btn) {
        btn.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
}

function toggleHighContrast() {
    isHighContrast = !isHighContrast;
    document.body.classList.toggle('high-contrast', isHighContrast);
    
    // Save preference
    localStorage.setItem('seedify-high-contrast', isHighContrast);
    
    // Update button text
    const btn = document.querySelector('[onclick="toggleHighContrast()"]');
    if (btn) {
        btn.textContent = isHighContrast ? '◯ Normal Contrast' : '⚫ High Contrast';
    }
}

function increaseFontSize() {
    if (currentFontSize < 24) {
        currentFontSize += 2;
        updateFontSize();
    }
}

function decreaseFontSize() {
    if (currentFontSize > 12) {
        currentFontSize -= 2;
        updateFontSize();
    }
}

function updateFontSize() {
    document.body.style.fontSize = currentFontSize + 'px';
    
    // Save preference
    localStorage.setItem('seedify-font-size', currentFontSize);
    
    // Update button states
    updateFontSizeButtons();
}

function updateFontSizeButtons() {
    const increaseBtn = document.querySelector('[onclick="increaseFontSize()"]');
    const decreaseBtn = document.querySelector('[onclick="decreaseFontSize()"]');
    
    if (increaseBtn) {
        increaseBtn.disabled = currentFontSize >= 24;
        increaseBtn.textContent = currentFontSize >= 24 ? '🔍 Max Size' : '🔍 Larger Text';
    }
    
    if (decreaseBtn) {
        decreaseBtn.disabled = currentFontSize <= 12;
        decreaseBtn.textContent = currentFontSize <= 12 ? '🔍 Min Size' : '🔍 Smaller Text';
    }
}

function toggleDyslexiaFont() {
    isDyslexiaFont = !isDyslexiaFont;
    document.body.classList.toggle('dyslexia-font', isDyslexiaFont);
    
    // Save preference
    localStorage.setItem('seedify-dyslexia-font', isDyslexiaFont);
    
    // Update button text
    const btn = document.querySelector('[onclick="toggleDyslexiaFont()"]');
    if (btn) {
        btn.textContent = isDyslexiaFont ? '📖 Normal Font' : '📖 Dyslexia Font';
    }
}

function invertColors() {
    isInverted = !isInverted;
    document.body.classList.toggle('inverted', isInverted);
    
    // Save preference
    localStorage.setItem('seedify-inverted', isInverted);
    
    // Update button text
    const btn = document.querySelector('[onclick="invertColors()"]');
    if (btn) {
        btn.textContent = isInverted ? '🔄 Normal Colors' : '🔄 Invert Colors';
    }
}

function highlightLinks() {
    linksHighlighted = !linksHighlighted;
    
    document.querySelectorAll('a, button').forEach(element => {
        if (linksHighlighted) {
            element.style.outline = '3px solid #ffff00';
            element.style.backgroundColor = '#ffff0020';
        } else {
            element.style.outline = '';
            element.style.backgroundColor = '';
        }
    });
    
    // Save preference
    localStorage.setItem('seedify-links-highlighted', linksHighlighted);
    
    // Update button text
    const btn = document.querySelector('[onclick="highlightLinks()"]');
    if (btn) {
        btn.textContent = linksHighlighted ? '🔗 Remove Highlight' : '🔗 Highlight Links';
    }
}

function speakText() {
    if (!speechSynthesis) {
        alert('Text-to-speech is not supported in your browser');
        return;
    }
    
    if (isReading) {
        // Stop current reading
        speechSynthesis.cancel();
        isReading = false;
        updateSpeechButton();
        return;
    }
    
    // Get text from the active page
    const activePage = document.querySelector('.page.active');
    if (!activePage) {
        alert('No content to read');
        return;
    }
    
    // Extract readable text
    let textToRead = '';
    const textElements = activePage.querySelectorAll('h1, h2, h3, p, li, td, .chat-message, .status-badge');
    
    textElements.forEach(element => {
        const text = element.textContent.trim();
        if (text && !element.closest('.accessibility-toolbar')) {
            textToRead += text + '. ';
        }
    });
    
    if (!textToRead.trim()) {
        alert('No readable content found');
        return;
    }
    
    // Create speech utterance
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 0.8;
    utterance.pitch = 1;
    utterance.volume = 0.8;
    
    // Set language based on current language
    if (currentLanguage === 'hi') {
        utterance.lang = 'hi-IN';
    } else {
        utterance.lang = 'en-US';
    }
    
    utterance.onstart = function() {
        isReading = true;
        updateSpeechButton();
    };
    
    utterance.onend = function() {
        isReading = false;
        updateSpeechButton();
    };
    
    utterance.onerror = function(event) {
        console.error('Speech synthesis error:', event);
        isReading = false;
        updateSpeechButton();
        alert('Error in text-to-speech. Please try again.');
    };
    
    // Start speaking
    speechSynthesis.speak(utterance);
}

function updateSpeechButton() {
    const btn = document.querySelector('[onclick="speakText()"]');
    if (btn) {
        btn.textContent = isReading ? '🔇 Stop Reading' : '🔊 Text to Speech';
    }
}

// Keyboard navigation enhancements
function enhanceKeyboardNavigation() {
    // Add focus indicators
    const style = document.createElement('style');
    style.textContent = `
        *:focus {
            outline: 3px solid #4A90E2 !important;
            outline-offset: 2px !important;
        }
        
        .skip-link {
            position: absolute;
            top: -40px;
            left: 6px;
            background: #000;
            color: #fff;
            padding: 8px;
            text-decoration: none;
            z-index: 10000;
            border-radius: 4px;
        }
        
        .skip-link:focus {
            top: 6px;
        }
    `;
    document.head.appendChild(style);
    
    // Add skip link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Handle keyboard navigation for custom elements
    document.addEventListener('keydown', function(e) {
        // ESC key to close modals and menus
        if (e.key === 'Escape') {
            // Close chatbot
            if (chatbotVisible) {
                toggleChatbot();
            }
            
            // Close accessibility toolbar on mobile
            if (window.innerWidth <= 768) {
                const toolbar = document.getElementById('accessibilityToolbar');
                if (toolbar && toolbar.style.transform === 'translateX(0px)') {
                    toolbar.style.transform = '';
                }
            }
        }
        
        // Enter key for buttons
        if (e.key === 'Enter' && e.target.tagName === 'BUTTON') {
            e.target.click();
        }
    });
}

// Initialize accessibility features
function initializeAccessibility() {
    // Load saved preferences
    const savedDarkMode = localStorage.getItem('seedify-dark-mode') === 'true';
    const savedHighContrast = localStorage.getItem('seedify-high-contrast') === 'true';
    const savedFontSize = parseInt(localStorage.getItem('seedify-font-size')) || 16;
    const savedDyslexiaFont = localStorage.getItem('seedify-dyslexia-font') === 'true';
    const savedInverted = localStorage.getItem('seedify-inverted') === 'true';
    const savedLinksHighlighted = localStorage.getItem('seedify-links-highlighted') === 'true';
    
    // Apply saved preferences
    if (savedDarkMode) {
        toggleDarkMode();
    }
    
    if (savedHighContrast) {
        toggleHighContrast();
    }
    
    if (savedFontSize !== 16) {
        currentFontSize = savedFontSize;
        updateFontSize();
    }
    
    if (savedDyslexiaFont) {
        toggleDyslexiaFont();
    }
    
    if (savedInverted) {
        invertColors();
    }
    
    if (savedLinksHighlighted) {
        highlightLinks();
    }
    
    // Enhance keyboard navigation
    enhanceKeyboardNavigation();
    
    // Add ARIA labels and descriptions
    addARIASupport();
    
    // Update button states
    updateFontSizeButtons();
    
    // Add reduced motion support
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.body.classList.add('reduced-motion');
        
        const style = document.createElement('style');
        style.textContent = `
            .reduced-motion * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        `;
        document.head.appendChild(style);
    }
}

function addARIASupport() {
    // Add ARIA labels to interactive elements
    const elements = [
        { selector: '.nav-link', label: 'Navigation link' },
        { selector: '.btn', label: 'Button' },
        { selector: '.modal', label: 'Dialog' },
        { selector: '.chatbot-window', label: 'Chat assistant' },
        { selector: '.accessibility-toolbar', label: 'Accessibility options' }
    ];
    
    elements.forEach(({ selector, label }) => {
        document.querySelectorAll(selector).forEach(element => {
            if (!element.getAttribute('aria-label') && !element.getAttribute('aria-labelledby')) {
                element.setAttribute('aria-label', label);
            }
        });
    });
    
    // Add live regions for dynamic content
    const chatBody = document.getElementById('chatbotBody');
    if (chatBody) {
        chatBody.setAttribute('aria-live', 'polite');
        chatBody.setAttribute('aria-relevant', 'additions');
    }
    
    // Add role attributes where needed
    document.querySelector('.sidebar')?.setAttribute('role', 'navigation');
    document.querySelector('.main-content')?.setAttribute('role', 'main');
    document.querySelector('.news-ticker')?.setAttribute('role', 'marquee');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAccessibility();
    
    // Add accessibility toolbar toggle for mobile
    const toolbar = document.getElementById('accessibilityToolbar');
    if (toolbar) {
        toolbar.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) {
                this.style.transform = 'translateX(0)';
            }
        });
        
        toolbar.addEventListener('mouseleave', function() {
            if (window.innerWidth > 768) {
                this.style.transform = '';
            }
        });
    }
});

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        toggleDarkMode,
        toggleHighContrast,
        increaseFontSize,
        decreaseFontSize,
        toggleDyslexiaFont,
        invertColors,
        highlightLinks,
        speakText,
        initializeAccessibility
    };
}
