// Global Variables
let currentLanguage = 'en';
let currentPDF = null;
let currentPage = 1;
let totalPages = 1;

// Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    const activeLink = document.querySelector(`[data-page="${pageId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    // Close sidebar on mobile after navigation
    if (window.innerWidth <= 768) {
        closeSidebar();
    }
}

// Sidebar toggle for mobile
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.remove('open');
}

// PDF Functions
const pdfUrls = {
    'guidelines': '/pdfs/seedify-guidelines.pdf',
    'scholarship-details': '/pdfs/scholarship-details.pdf',
    'dbt-poster': '/pdfs/dbt-poster.pdf'
};

const pdfTitles = {
    'guidelines': 'Seedify Guidelines - Aadhaar Seeding & Scholarship Linking',
    'scholarship-details': 'Scholarship Details - Step-by-step Guide',
    'dbt-poster': 'DBT Awareness Poster'
};

async function viewPDF(pdfType) {
    const pdfUrl = pdfUrls[pdfType];
    const pdfTitle = pdfTitles[pdfType];
    
    if (!pdfUrl) {
        alert('PDF not found');
        return;
    }

    document.getElementById('pdfModalTitle').textContent = pdfTitle;
    document.getElementById('loadingPDF').style.display = 'block';
    document.getElementById('pdfCanvas').style.display = 'none';
    document.getElementById('pdfModal').style.display = 'block';
    
    try {
        const response = await fetch(pdfUrl);
        if (!response.ok) {
            throw new Error('PDF not found');
        }
        
        const pdfData = await response.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({data: pdfData}).promise;
        
        currentPDF = pdf;
        totalPages = pdf.numPages;
        currentPage = 1;
        
        await renderPage(currentPage);
        
        document.getElementById('loadingPDF').style.display = 'none';
        document.getElementById('pdfCanvas').style.display = 'block';
        document.querySelector('.pdf-controls').style.display = 'flex';
        updatePageInfo();
        
    } catch (error) {
        console.error('Error loading PDF:', error);
        document.getElementById('loadingPDF').textContent = 'Error loading PDF. Please try again.';
    }
}

async function renderPage(pageNum) {
    if (!currentPDF) return;
    
    try {
        const page = await currentPDF.getPage(pageNum);
        const canvas = document.getElementById('pdfCanvas');
        const context = canvas.getContext('2d');
        
        const viewport = page.getViewport({scale: 1.5});
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        
        await page.render({
            canvasContext: context,
            viewport: viewport
        }).promise;
        
    } catch (error) {
        console.error('Error rendering page:', error);
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderPage(currentPage);
        updatePageInfo();
    }
}

function nextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        renderPage(currentPage);
        updatePageInfo();
    }
}

function updatePageInfo() {
    document.getElementById('pageInfo').textContent = `Page ${currentPage} of ${totalPages}`;
}

function downloadPDF(pdfType) {
    const pdfUrl = pdfUrls[pdfType];
    const pdfTitle = pdfTitles[pdfType];
    
    if (!pdfUrl) {
        alert('PDF not found');
        return;
    }

    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `${pdfTitle.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function downloadCurrentPDF() {
    // Find the current PDF type by checking which one is being viewed
    const title = document.getElementById('pdfModalTitle').textContent;
    for (const [key, pdfTitle] of Object.entries(pdfTitles)) {
        if (title === pdfTitle) {
            downloadPDF(key);
            break;
        }
    }
}

function closePDFModal() {
    document.getElementById('pdfModal').style.display = 'none';
    currentPDF = null;
    currentPage = 1;
    totalPages = 1;
}

// Seeding Process Modal
function showSeedingProcess() {
    document.getElementById('seedingProcessModal').style.display = 'block';
}

function closeSeedingModal() {
    document.getElementById('seedingProcessModal').style.display = 'none';
}

// Login Modal
function showLogin() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Basic validation
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    // TODO: Implement actual authentication logic
    alert('Login functionality will be implemented with proper authentication');
    closeLoginModal();
}

function showSignup() {
    alert('Signup functionality will be implemented with proper authentication');
}

// Form Functions
function checkSeedingStatus(event) {
    event.preventDefault();
    const refNumber = document.getElementById('refNumber').value;
    const captcha = document.getElementById('captcha').value;
    const expectedCaptcha = document.getElementById('captchaText').textContent;
    
    if (!refNumber.trim()) {
        alert('Please enter a reference number');
        return;
    }
    
    if (captcha !== expectedCaptcha) {
        alert('Invalid captcha. Please try again.');
        refreshCaptcha();
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Checking...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        alert(`Status checked for reference number: ${refNumber}\n\nThis is a prototype. In production, this would connect to the actual seeding status API.`);
        
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function refreshCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById('captchaText').textContent = result;
    document.getElementById('captcha').value = '';
}

function resetForm() {
    const form = document.querySelector('#seeding form');
    if (form) {
        form.reset();
        refreshCaptcha();
    }
}

function checkRequestStatus(event) {
    event.preventDefault();
    const requestId = document.getElementById('requestId').value;
    
    if (!requestId.trim()) {
        alert('Please enter a request ID');
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Checking...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        document.getElementById('requestResult').style.display = 'block';
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Close modals when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize captcha
    refreshCaptcha();
    
    // Add click handlers to navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
            }
        });
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        const sidebar = document.getElementById('sidebar');
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        
        if (window.innerWidth <= 768 && 
            sidebar.classList.contains('open') && 
            !sidebar.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            closeSidebar();
        }
    });

    // Handle escape key to close modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close any open modals
            document.querySelectorAll('.modal').forEach(modal => {
                modal.style.display = 'none';
            });
        }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            document.getElementById('sidebar').classList.remove('open');
        }
    });
});

// Utility Functions
function showError(message) {
    alert('Error: ' + message);
}

function showSuccess(message) {
    alert('Success: ' + message);
}

function showLoading(element, show = true) {
    if (element) {
        if (show) {
            element.classList.add('loading');
            element.disabled = true;
        } else {
            element.classList.remove('loading');
            element.disabled = false;
        }
    }
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showPage,
        viewPDF,
        downloadPDF,
        refreshCaptcha,
        checkSeedingStatus,
        checkRequestStatus
    };
}
