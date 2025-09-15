import type { Express } from "express";
import { createServer, type Server } from "http";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve PDF files
  app.get('/pdfs/:filename', (req, res) => {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, 'public', 'pdfs', filename);
    
    // Security check to prevent directory traversal
    if (!filename.match(/^[a-zA-Z0-9-_]+\.pdf$/)) {
      return res.status(400).json({ error: 'Invalid filename' });
    }
    
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'PDF not found' });
    }
    
    // Set appropriate headers for PDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="${filename}"`);
    
    // Stream the file
    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);
    
    fileStream.on('error', (error) => {
      console.error('Error streaming PDF:', error);
      res.status(500).json({ error: 'Error serving PDF' });
    });
  });

  // API endpoint to check if PDFs exist
  app.get('/api/pdfs/status', (req, res) => {
    const pdfDir = path.join(__dirname, 'public', 'pdfs');
    const pdfs = [
      'seedify-guidelines.pdf',
      'scholarship-details.pdf', 
      'dbt-poster.pdf'
    ];
    
    const status = pdfs.map(filename => {
      const filePath = path.join(pdfDir, filename);
      return {
        filename,
        exists: fs.existsSync(filePath),
        size: fs.existsSync(filePath) ? fs.statSync(filePath).size : 0
      };
    });
    
    res.json({ pdfs: status });
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ 
      status: 'ok', 
      timestamp: new Date().toISOString(),
      service: 'Seedify Portal'
    });
  });

  // Contact form endpoint (for future use)
  app.post('/api/contact', (req, res) => {
    const { name, email, message, subject } = req.body;
    
    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ 
        error: 'Missing required fields: name, email, message' 
      });
    }
    
    // In production, this would send an email or save to database
    console.log('Contact form submission:', { name, email, subject, message });
    
    res.json({ 
      success: true, 
      message: 'Thank you for your message. We will get back to you soon.' 
    });
  });

  // Seeding status check endpoint (mock for demonstration)
  app.post('/api/seeding-status', (req, res) => {
    const { referenceNumber, operation, seedingType } = req.body;
    
    if (!referenceNumber) {
      return res.status(400).json({ 
        error: 'Reference number is required' 
      });
    }
    
    // Mock response based on reference number pattern
    const mockResponse = {
      referenceNumber,
      operation: operation || 'seeding',
      seedingType: seedingType || 'fresh',
      status: referenceNumber.startsWith('REF') ? 'completed' : 'in-progress',
      bankName: 'State Bank of India',
      aadhaarNumber: 'XXXX-XXXX-' + referenceNumber.slice(-4),
      lastUpdated: new Date().toISOString(),
      expectedCompletion: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
    };
    
    // Simulate processing delay
    setTimeout(() => {
      res.json(mockResponse);
    }, 1500);
  });

  // Request status check endpoint
  app.post('/api/request-status', (req, res) => {
    const { requestId } = req.body;
    
    if (!requestId) {
      return res.status(400).json({ 
        error: 'Request ID is required' 
      });
    }
    
    // Mock response
    const mockResponse = {
      requestId,
      status: 'in-progress',
      submissionDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      expectedCompletion: '2-3 working days',
      lastUpdated: new Date().toISOString(),
      remarks: 'Your request is being processed. You will receive an SMS confirmation once completed.'
    };
    
    res.json(mockResponse);
  });

  // Chatbot endpoint for advanced queries
  app.post('/api/chatbot', (req, res) => {
    const { message, language = 'en' } = req.body;
    
    if (!message) {
      return res.status(400).json({ 
        error: 'Message is required' 
      });
    }
    
    // Simple response logic (in production, this could use NLP)
    let response = language === 'hi' 
      ? 'मैं आपकी सहायता करने के लिए यहाँ हूँ। कृपया अपना प्रश्न पूछें।'
      : 'I\'m here to help you. Please ask your question.';
    
    if (message.toLowerCase().includes('status')) {
      response = language === 'hi'
        ? 'स्थिति जांचने के लिए अपना संदर्भ नंबर दर्ज करें।'
        : 'Please enter your reference number to check status.';
    }
    
    res.json({ 
      response, 
      language,
      timestamp: new Date().toISOString() 
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
