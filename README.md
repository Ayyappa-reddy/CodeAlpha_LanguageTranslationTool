# 🌐 Language Translation Tool

A modern web application for translating text between 100+ languages using Microsoft Azure Translator API. Built with Node.js, Express.js, and a beautiful responsive frontend.

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.18+-blue.svg)](https://expressjs.com/)
[![Azure Translator](https://img.shields.io/badge/Azure%20Translator-API-orange.svg)](https://azure.microsoft.com/en-us/services/cognitive-services/translator/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## ✨ Features

- **🌍 Multi-language Support**: Translate between 100+ languages including English, Spanish, French, German, Chinese, Japanese, Korean, Arabic, Hindi, and many more
- **🔍 Auto-detect Language**: Automatically detect the source language of your text
- **🔊 Text-to-Speech**: Listen to both input and translated text with natural voice synthesis
- **📱 Modern UI**: Clean, responsive design with smooth animations and intuitive user experience
- **⚡ Real-time Translation**: Fast translation using Microsoft Azure Translator API
- **🎨 User-friendly Interface**: 
  - Character count display
  - Language swap functionality
  - Copy to clipboard feature
  - Clear input option
  - Keyboard shortcuts (Ctrl+Enter to translate, Escape to clear)
- **🛡️ Error Handling**: Comprehensive error handling with user-friendly messages
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (version 14 or higher)
- npm (comes with Node.js)
- Microsoft Azure Translator API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/language-translation-tool.git
   cd language-translation-tool
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Azure Translator API credentials**
   
   First, get your Azure Translator API key:
   - Go to [Azure Portal](https://portal.azure.com/)
   - Create or navigate to your Translator resource
   - Go to "Keys and Endpoint" section
   - Copy your API key and region

   Then create a `.env` file in the project root:
   ```bash
   cp env.example .env
   ```

   Edit the `.env` file and add your credentials:
   ```env
   AZURE_TRANSLATOR_KEY=your_azure_translator_api_key_here
   AZURE_TRANSLATOR_REGION=your_azure_region_here
   PORT=3000
   ```

4. **Start the application**
   ```bash
   npm start
   ```

5. **Access the application**
   Open your browser and go to: `http://localhost:3000`

## 📁 Project Structure

```
language-translation-tool/
├── app.js                 # Express server and API endpoints
├── package.json           # Project dependencies and scripts
├── env.example           # Environment variables template
├── README.md             # This file
├── LICENSE               # MIT License
├── .gitignore            # Git ignore file
└── public/               # Frontend files
    ├── index.html        # Main HTML page
    ├── styles.css        # CSS styling
    ├── script.js         # Frontend JavaScript
    ├── demo.html         # Demo mode (no Azure credentials needed)
    └── speech-test.html  # Speech synthesis test page
```

## 🔧 API Endpoints

### POST /translate
Translates text from one language to another.

**Request Body:**
```json
{
  "text": "Hello, world!",
  "fromLang": "en",
  "toLang": "es"
}
```

**Response:**
```json
{
  "success": true,
  "translatedText": "¡Hola, mundo!",
  "originalText": "Hello, world!",
  "fromLang": "en",
  "toLang": "es",
  "detectedLanguage": "en"
}
```

### GET /health
Health check endpoint to verify the service is running.

## 🌍 Supported Languages

The application supports 100+ languages including:

- **English** (en)
- **Spanish** (es)
- **French** (fr)
- **German** (de)
- **Chinese (Simplified)** (zh-Hans)
- **Japanese** (ja)
- **Korean** (ko)
- **Italian** (it)
- **Portuguese** (pt)
- **Russian** (ru)
- **Arabic** (ar)
- **Hindi** (hi)
- **And 90+ more languages...**

## ⌨️ Keyboard Shortcuts

- **Ctrl/Cmd + Enter**: Translate text
- **Escape**: Clear all text
- **🔊 Button**: Listen to text (works for both input and output)

## 🎨 Features in Detail

### Frontend Features
- **Responsive Design**: Adapts to different screen sizes
- **Real-time Character Count**: Shows character count as you type
- **Language Swap**: Quick button to swap source and target languages
- **Copy to Clipboard**: One-click copy of translated text
- **Text-to-Speech**: 🔊 buttons to listen to both input and translated text
- **Auto-detect Language**: Automatically detect source language with visual feedback
- **Loading States**: Visual feedback during translation
- **Error Handling**: User-friendly error messages
- **Auto-resize Textareas**: Textareas grow with content

### Backend Features
- **Express.js Server**: Fast and reliable Node.js server
- **Azure Translator Integration**: Professional translation service
- **Error Handling**: Comprehensive error handling for API failures
- **Input Validation**: Validates all user inputs
- **CORS Support**: Ready for cross-origin requests
- **Health Check Endpoint**: For monitoring and deployment

## 🔒 Security Features

- Environment variables for sensitive data
- Input validation and sanitization
- Error handling without exposing internal details
- Rate limiting considerations

## 🚀 Deployment

### Local Development
```bash
npm run dev  # Uses nodemon for auto-restart
```

### Production
```bash
npm start
```

### Environment Variables for Production
Make sure to set these environment variables in your production environment:
- `AZURE_TRANSLATOR_KEY`
- `AZURE_TRANSLATOR_REGION`
- `PORT` (optional, defaults to 3000)

### Deployment Platforms

#### Heroku
```bash
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set AZURE_TRANSLATOR_KEY=your_key
heroku config:set AZURE_TRANSLATOR_REGION=your_region

# Deploy
git push heroku main
```

#### Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Deploy
railway up
```

## 🧪 Testing

### Test Speech Synthesis
Visit: `http://localhost:3000/speech-test.html`

### Test Demo Mode
Visit: `http://localhost:3000/demo.html` (no Azure credentials needed)

### Run Backend Tests
```bash
node test-auto-detect.js
```

## 🐛 Troubleshooting

### Common Issues

1. **"Azure Translator API credentials not configured"**
   - Make sure you have created a `.env` file
   - Verify your API key and region are correct
   - Check that the `.env` file is in the project root

2. **"Invalid Azure Translator API credentials"**
   - Verify your API key is correct
   - Check that your Azure Translator service is active
   - Ensure you have sufficient quota/credits

3. **"Rate limit exceeded"**
   - Azure Translator has rate limits
   - Wait a moment and try again
   - Consider upgrading your Azure plan if this happens frequently

4. **"Speech synthesis not working"**
   - Try different browsers (Firefox works best)
   - Check browser permissions
   - Use the speech test page for debugging

5. **"Port already in use"**
   - Change the PORT in your `.env` file
   - Or kill the process using the current port

### Getting Azure Translator API Key

1. Go to [Azure Portal](https://portal.azure.com/)
2. Create a new "Translator" resource or use an existing one
3. Navigate to "Keys and Endpoint"
4. Copy Key 1 and Region
5. Add them to your `.env` file

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Microsoft Azure Translator API](https://azure.microsoft.com/en-us/services/cognitive-services/translator/) for translation services
- [Express.js](https://expressjs.com/) for the web framework
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) for text-to-speech functionality

## 📞 Support

If you encounter any issues or have questions, please:
1. Check the troubleshooting section above
2. Verify your Azure Translator API credentials
3. Ensure all dependencies are installed correctly
4. Open an issue on GitHub

---

**Happy Translating! 🌐✨**

Made with ❤️ by Ayyappa Reddy
