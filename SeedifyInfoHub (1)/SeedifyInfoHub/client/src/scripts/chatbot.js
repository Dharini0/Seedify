// Chatbot functionality
let chatbotVisible = false;

// FAQ responses in multiple languages
const faqResponses = {
    en: {
        'aadhaar seeding': 'Aadhaar seeding is the process of linking your bank account with your Aadhaar number. This is mandatory for receiving scholarships through Direct Benefit Transfer (DBT).',
        'scholarship status': 'To check your scholarship status, visit the National Scholarship Portal at scholarships.gov.in or use our scholarship tracking section.',
        'how to de-seed': 'For Aadhaar de-seeding, you need to visit your bank branch with proper documentation. The bank will help you unlink your Aadhaar from the account.',
        'guidelines': 'You can download our complete guidelines PDF from the home page or visit the Guidelines section for detailed information about Aadhaar seeding.',
        'dbt': 'Direct Benefit Transfer (DBT) ensures scholarships are directly credited to your bank account. Your account must be seeded with Aadhaar to receive DBT payments.',
        'documents required': 'For Aadhaar seeding, you need: Aadhaar Card, Bank Passbook, Income Certificate, Community Certificate, and Academic Marksheets.',
        'bank visit': 'To seed Aadhaar at bank: Take Aadhaar Card and Passbook, ask for Aadhaar Seeding Form, fill details, submit with attested Aadhaar copy.',
        'npci portal': 'Visit NPCI portal at website.npci.org.in for official seeding support and status checking.',
        'help': 'For assistance, you can contact our support at support@seedify.gov.in or call 1800-123-4567 during working hours (Mon-Fri, 9 AM - 6 PM).',
        'mobile update': 'Ensure your mobile number is linked with Aadhaar for receiving OTPs and SMS confirmations during the seeding process.'
    },
    hi: {
        'aadhaar seeding': 'आधार सीडिंग आपके बैंक खाते को आधार नंबर से जोड़ने की प्रक्रिया है। छात्रवृत्ति प्राप्त करने के लिए यह आवश्यक है।',
        'scholarship status': 'छात्रवृत्ति की स्थिति जांचने के लिए scholarships.gov.in पर जाएं या हमारे छात्रवृत्ति ट्रैकिंग सेक्शन का उपयोग करें।',
        'how to de-seed': 'आधार डी-सीडिंग के लिए आपको अपनी बैंक शाखा में उचित दस्तावेजों के साथ जाना होगा।',
        'guidelines': 'आप हमारे होम पेज से पूर्ण दिशानिर्देश PDF डाउनलोड कर सकते हैं या विस्तृत जानकारी के लिए दिशानिर्देश अनुभाग देखें।',
        'dbt': 'प्रत्यक्ष लाभ स्थानांतरण (DBT) सुनिश्चित करता है कि छात्रवृत्ति सीधे आपके बैंक खाते में जमा हो।',
        'documents required': 'आधार सीडिंग के लिए आवश्यक: आधार कार्ड, बैंक पासबुक, आय प्रमाण पत्र, जाति प्रमाण पत्र, शैक्षणिक अंकपत्रक।',
        'bank visit': 'बैंक में आधार सीड करने के लिए: आधार कार्ड और पासबुक लें, आधार सीडिंग फॉर्म मांगें, विवरण भरें।',
        'npci portal': 'आधिकारिक सीडिंग सहायता के लिए NPCI पोर्टल website.npci.org.in पर जाएं।',
        'help': 'सहायता के लिए, support@seedify.gov.in पर संपर्क करें या कार्य समय में 1800-123-4567 पर कॉल करें।',
        'mobile update': 'सीडिंग प्रक्रिया के दौरान OTP और SMS पुष्टि प्राप्त करने के लिए अपना मोबाइल नंबर आधार से जुड़ा रखें।'
    }
};

// Common greetings and responses
const commonResponses = {
    en: {
        greeting: "Hello! I'm Seedify Assistant. I can help you with Aadhaar seeding and scholarship queries. How can I assist you today?",
        fallback: "I'm here to help with Aadhaar seeding and scholarship queries. You can ask me about:\n• Aadhaar seeding process\n• Scholarship status\n• DBT information\n• Required documents\n• Bank procedures\n\nWhat would you like to know?",
        thanks: "You're welcome! Feel free to ask if you have more questions about Aadhaar seeding or scholarships.",
        goodbye: "Thank you for using Seedify Assistant! Have a great day!"
    },
    hi: {
        greeting: "नमस्ते! मैं Seedify सहायक हूं। मैं आधार सीडिंग और छात्रवृत्ति की जानकारी में आपकी सहायता कर सकता हूं।",
        fallback: "मैं आधार सीडिंग और छात्रवृत्ति की जानकारी में सहायता के लिए यहाँ हूँ। आप मुझसे पूछ सकते हैं:\n• आधार सीडिंग प्रक्रिया\n• छात्रवृत्ति स्थिति\n• DBT जानकारी\n• आवश्यक दस्तावेज\n• बैंक प्रक्रियाएं",
        thanks: "आपका स्वागत है! आधार सीडिंग या छात्रवृत्ति के बारे में अधिक प्रश्न हों तो पूछें।",
        goodbye: "Seedify सहायक का उपयोग करने के लिए धन्यवाद! आपका दिन मंगलमय हो!"
    }
};

function toggleChatbot() {
    const chatWindow = document.getElementById('chatbotWindow');
    chatbotVisible = !chatbotVisible;
    chatWindow.style.display = chatbotVisible ? 'block' : 'none';
    
    if (chatbotVisible && !document.querySelector('.chat-message')) {
        // Add initial greeting if no messages exist
        setTimeout(() => {
            addChatMessage(commonResponses[currentLanguage].greeting, 'bot');
        }, 500);
    }
}

function sendMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();
    
    if (message) {
        addChatMessage(message, 'user');
        input.value = '';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Simulate bot response with delay
        setTimeout(() => {
            hideTypingIndicator();
            const response = getChatbotResponse(message);
            addChatMessage(response, 'bot');
        }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
    }
}

function addChatMessage(message, sender) {
    const chatBody = document.getElementById('chatbotBody');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.textContent = message;
    chatBody.appendChild(messageDiv);
    
    // Auto-scroll to bottom
    chatBody.scrollTop = chatBody.scrollHeight;
    
    // Add timestamp data for potential future use
    messageDiv.setAttribute('data-timestamp', new Date().toISOString());
}

function showTypingIndicator() {
    const chatBody = document.getElementById('chatbotBody');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message bot typing-indicator';
    typingDiv.textContent = currentLanguage === 'hi' ? 'टाइप कर रहा है...' : 'Typing...';
    typingDiv.id = 'typingIndicator';
    chatBody.appendChild(typingDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function getChatbotResponse(message) {
    const lowerMessage = message.toLowerCase();
    const responses = faqResponses[currentLanguage];
    const common = commonResponses[currentLanguage];
    
    // Check for greetings
    if (lowerMessage.match(/^(hi|hello|hey|namaste|namaskar|नमस्ते|हैलो)/)) {
        return common.greeting;
    }
    
    // Check for thanks
    if (lowerMessage.match(/(thank|thanks|dhanyawad|धन्यवाद|शुक्रिया)/)) {
        return common.thanks;
    }
    
    // Check for goodbye
    if (lowerMessage.match(/(bye|goodbye|alvida|अलविदा|बाय)/)) {
        return common.goodbye;
    }
    
    // Check FAQ responses
    for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key.toLowerCase()) || 
            (currentLanguage === 'hi' && checkHindiKeywords(lowerMessage, key))) {
            return response;
        }
    }
    
    // Check for specific terms
    if (lowerMessage.includes('pdf') || lowerMessage.includes('download')) {
        return currentLanguage === 'hi' 
            ? 'आप होम पेज से सभी आवश्यक PDF डाउनलोड कर सकते हैं या दिशानिर्देश सेक्शन देख सकते हैं।'
            : 'You can download all necessary PDFs from the home page or visit the Guidelines section.';
    }
    
    if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email')) {
        return currentLanguage === 'hi'
            ? 'सहायता के लिए: ईमेल - support@seedify.gov.in, फोन - 1800-123-4567 (सोमवार-शुक्रवार, सुबह 9 - शाम 6)'
            : 'For support: Email - support@seedify.gov.in, Phone - 1800-123-4567 (Mon-Fri, 9 AM - 6 PM)';
    }
    
    // Default fallback response
    return common.fallback;
}

function checkHindiKeywords(message, key) {
    const hindiKeywords = {
        'aadhaar seeding': ['आधार', 'सीडिंग', 'लिंकिंग'],
        'scholarship': ['छात्रवृत्ति', 'स्कॉलरशिप'],
        'dbt': ['डीबीटी', 'लाभ', 'स्थानांतरण'],
        'documents': ['दस्तावेज', 'कागजात'],
        'bank': ['बैंक', 'खाता']
    };
    
    const keywords = hindiKeywords[key];
    return keywords && keywords.some(keyword => message.includes(keyword));
}

function setLanguage(lang) {
    currentLanguage = lang;
    
    // Update language toggle buttons
    document.querySelectorAll('.language-toggle button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[onclick="setLanguage('${lang}')"]`).classList.add('active');
    
    // Clear chat and show new greeting
    const chatBody = document.getElementById('chatbotBody');
    chatBody.innerHTML = '';
    
    // Add language switch acknowledgment
    setTimeout(() => {
        const message = lang === 'hi' 
            ? 'भाषा हिंदी में बदल दी गई है। मैं आपकी कैसे सहायता कर सकता हूं?'
            : 'Language switched to English. How can I assist you today?';
        addChatMessage(message, 'bot');
    }, 300);
}

// Initialize chatbot when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set default language
    setLanguage('en');
    
    // Handle Enter key in chatbot input
    const chatInput = document.getElementById('chatbotInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }
});

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        toggleChatbot,
        sendMessage,
        getChatbotResponse,
        setLanguage,
        addChatMessage
    };
}
