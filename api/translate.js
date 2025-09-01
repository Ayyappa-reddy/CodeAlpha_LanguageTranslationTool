const axios = require('axios');

// Generate UUID for Azure API request
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

module.exports = async (req, res) => {
    // Enable CORS for Vercel
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    // Handle preflight request
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed. Use POST.' });
    }

    try {
        const { text, fromLang, toLang } = req.body;

        // Validate required parameters
        if (!text || !fromLang || !toLang) {
            return res.status(400).json({
                error: 'Missing required parameters: text, fromLang, and toLang are required'
            });
        }

        if (!text.trim()) {
            return res.status(400).json({
                error: 'Text cannot be empty'
            });
        }

        // Check if Azure credentials are configured
        if (!process.env.AZURE_TRANSLATOR_KEY || !process.env.AZURE_TRANSLATOR_REGION) {
            return res.status(500).json({
                error: 'Azure Translator API credentials not configured. Please check your environment variables.'
            });
        }

        // Prepare the request to Azure Translator API
        const endpoint = 'https://api.cognitive.microsofttranslator.com/translate';
        const params = new URLSearchParams({
            'api-version': '3.0',
            'to': toLang
        });

        // Add from parameter only if not auto-detect
        if (fromLang !== 'auto') {
            params.append('from', fromLang);
        }

        console.log('Translation request:', {
            text: text.substring(0, 50) + '...',
            fromLang: fromLang,
            toLang: toLang,
            params: params.toString()
        });

        const response = await axios.post(`${endpoint}?${params}`, 
            [{ text: text }],
            {
                headers: {
                    'Ocp-Apim-Subscription-Key': process.env.AZURE_TRANSLATOR_KEY,
                    'Ocp-Apim-Subscription-Region': process.env.AZURE_TRANSLATOR_REGION,
                    'Content-Type': 'application/json',
                    'X-ClientTraceId': generateUUID()
                }
            }
        );

        console.log('Azure response:', JSON.stringify(response.data, null, 2));

        // Extract translated text and detected language from response
        const translatedText = response.data[0].translations[0].text;
        const detectedLanguage = response.data[0].detectedLanguage?.language || null;

        res.json({
            success: true,
            translatedText: translatedText,
            originalText: text,
            fromLang: fromLang === 'auto' ? detectedLanguage : fromLang,
            toLang: toLang,
            detectedLanguage: detectedLanguage
        });

    } catch (error) {
        console.error('Translation error:', error.response?.data || error.message);
        
        if (error.response?.status === 401) {
            return res.status(401).json({
                error: 'Invalid Azure Translator API credentials. Please check your API key and region.'
            });
        } else if (error.response?.status === 400) {
            return res.status(400).json({
                error: 'Invalid request parameters. Please check your language codes.',
                details: error.response?.data
            });
        } else if (error.response?.status === 429) {
            return res.status(429).json({
                error: 'Rate limit exceeded. Please try again later.'
            });
        } else {
            return res.status(500).json({
                error: 'Translation service temporarily unavailable. Please try again later.',
                details: error.response?.data || error.message
            });
        }
    }
};
