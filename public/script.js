// DOM elements
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const fromLang = document.getElementById('fromLang');
const toLang = document.getElementById('toLang');
const translateBtn = document.getElementById('translateBtn');
const swapBtn = document.getElementById('swapBtn');
const clearInputBtn = document.getElementById('clearInput');
const copyOutputBtn = document.getElementById('copyOutput');
const charCount = document.getElementById('charCount');
const speakInputBtn = document.getElementById('speakInput');
const speakOutputBtn = document.getElementById('speakOutput');
const detectedLanguage = document.getElementById('detectedLanguage');
const detectedLangName = document.getElementById('detectedLangName');

// State
let isTranslating = false;
let speechSynthesis = window.speechSynthesis;
let currentUtterance = null;
let voicesLoaded = false;
let voiceLoadAttempts = 0;

// Language mapping for display names
const languageNames = {
    'af': 'Afrikaans', 'sq': 'Albanian', 'am': 'Amharic', 'ar': 'Arabic',
    'hy': 'Armenian', 'as': 'Assamese', 'az': 'Azerbaijani', 'bn': 'Bangla',
    'eu': 'Basque', 'be': 'Belarusian', 'bs': 'Bosnian', 'bg': 'Bulgarian',
    'ca': 'Catalan', 'ceb': 'Cebuano', 'zh-Hans': 'Chinese (Simplified)',
    'zh-Hant': 'Chinese (Traditional)', 'hr': 'Croatian', 'cs': 'Czech',
    'da': 'Danish', 'nl': 'Dutch', 'en': 'English', 'eo': 'Esperanto',
    'et': 'Estonian', 'fil': 'Filipino', 'fi': 'Finnish', 'fr': 'French',
    'gl': 'Galician', 'ka': 'Georgian', 'de': 'German', 'el': 'Greek',
    'gu': 'Gujarati', 'ht': 'Haitian Creole', 'ha': 'Hausa', 'haw': 'Hawaiian',
    'he': 'Hebrew', 'hi': 'Hindi', 'hmn': 'Hmong', 'hu': 'Hungarian',
    'is': 'Icelandic', 'ig': 'Igbo', 'id': 'Indonesian', 'ga': 'Irish',
    'it': 'Italian', 'ja': 'Japanese', 'jv': 'Javanese', 'kn': 'Kannada',
    'kk': 'Kazakh', 'km': 'Khmer', 'rw': 'Kinyarwanda', 'ko': 'Korean',
    'ku': 'Kurdish', 'ky': 'Kyrgyz', 'lo': 'Lao', 'la': 'Latin',
    'lv': 'Latvian', 'lt': 'Lithuanian', 'lb': 'Luxembourgish', 'mk': 'Macedonian',
    'mg': 'Malagasy', 'ms': 'Malay', 'ml': 'Malayalam', 'mt': 'Maltese',
    'mi': 'Maori', 'mr': 'Marathi', 'mn': 'Mongolian', 'my': 'Myanmar (Burmese)',
    'ne': 'Nepali', 'no': 'Norwegian', 'ny': 'Nyanja (Chichewa)', 'or': 'Odia (Oriya)',
    'om': 'Oromo', 'ps': 'Pashto', 'fa': 'Persian', 'pl': 'Polish',
    'pt': 'Portuguese', 'pa': 'Punjabi', 'qu': 'Quechua', 'ro': 'Romanian',
    'ru': 'Russian', 'sm': 'Samoan', 'gd': 'Scots Gaelic', 'sr': 'Serbian',
    'st': 'Sesotho', 'sn': 'Shona', 'sd': 'Sindhi', 'si': 'Sinhala (Sinhalese)',
    'sk': 'Slovak', 'sl': 'Slovenian', 'so': 'Somali', 'es': 'Spanish',
    'su': 'Sundanese', 'sw': 'Swahili', 'sv': 'Swedish', 'tg': 'Tajik',
    'ta': 'Tamil', 'tt': 'Tatar', 'te': 'Telugu', 'th': 'Thai',
    'ti': 'Tigrinya', 'ts': 'Tsonga', 'tr': 'Turkish', 'tk': 'Turkmen',
    'ak': 'Twi (Akan)', 'uk': 'Ukrainian', 'ur': 'Urdu', 'ug': 'Uyghur',
    'uz': 'Uzbek', 've': 'Venda', 'vi': 'Vietnamese', 'cy': 'Welsh',
    'xh': 'Xhosa', 'yi': 'Yiddish', 'yo': 'Yoruba', 'zu': 'Zulu'
};

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Character count update
    inputText.addEventListener('input', updateCharCount);
    
    // Translate button
    translateBtn.addEventListener('click', handleTranslate);
    
    // Enter key in input textarea
    inputText.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.ctrlKey) {
            e.preventDefault();
            handleTranslate();
        }
    });
    
    // Swap languages
    swapBtn.addEventListener('click', swapLanguages);
    
    // Clear input
    clearInputBtn.addEventListener('click', clearInput);
    
    // Copy output
    copyOutputBtn.addEventListener('click', copyOutput);
    
    // Text-to-speech buttons
    speakInputBtn.addEventListener('click', () => speakText(inputText.value, fromLang.value));
    speakOutputBtn.addEventListener('click', () => speakText(outputText.value, toLang.value));
    
    // Initialize character count
    updateCharCount();
    
    // Check if speech synthesis is supported
    if (!speechSynthesis) {
        speakInputBtn.style.display = 'none';
        speakOutputBtn.style.display = 'none';
    } else {
        // Initialize speech synthesis
        initializeSpeechSynthesis();
    }
});

// Initialize speech synthesis with better voice loading
function initializeSpeechSynthesis() {
    // Try to load voices immediately
    loadVoices();
    
    // Listen for voices to be loaded
    speechSynthesis.onvoiceschanged = function() {
        loadVoices();
    };
    
    // Fallback: try to load voices after a delay
    setTimeout(loadVoices, 1000);
    setTimeout(loadVoices, 3000);
}

// Load voices with better error handling
function loadVoices() {
    try {
        const voices = speechSynthesis.getVoices();
        if (voices && voices.length > 0) {
            voicesLoaded = true;
            console.log(`Speech synthesis voices loaded: ${voices.length} voices available`);
            console.log('Available voices:', voices.map(v => `${v.name} (${v.lang})`));
        } else {
            voiceLoadAttempts++;
            console.log(`Voice loading attempt ${voiceLoadAttempts}: No voices available yet`);
            
            // If we've tried multiple times, assume voices are available anyway
            if (voiceLoadAttempts >= 3) {
                voicesLoaded = true;
                console.log('Assuming voices are available after multiple attempts');
            }
        }
    } catch (error) {
        console.error('Error loading voices:', error);
        // Assume voices are available even if we can't load them
        voicesLoaded = true;
    }
}

// Update character count
function updateCharCount() {
    const count = inputText.value.length;
    charCount.textContent = `${count} character${count !== 1 ? 's' : ''}`;
}

// Handle translation
async function handleTranslate() {
    const text = inputText.value.trim();
    
    // Validate input
    if (!text) {
        showAlert('Please enter some text to translate.', 'error');
        inputText.focus();
        return;
    }
    
    // Check if languages are the same (but allow auto-detect)
    if (fromLang.value === toLang.value && fromLang.value !== 'auto') {
        showAlert('Source and target languages must be different.', 'error');
        return;
    }
    
    // Prevent multiple simultaneous requests
    if (isTranslating) {
        return;
    }
    
    // Set loading state
    setLoadingState(true);
    
    try {
        const response = await fetch('/api/translate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text,
                fromLang: fromLang.value,
                toLang: toLang.value
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Success
            outputText.value = data.translatedText;
            
            // Show detected language if auto-detect was used
            if (fromLang.value === 'auto' && data.detectedLanguage) {
                showDetectedLanguage(data.detectedLanguage);
            } else {
                hideDetectedLanguage();
            }
            
            showAlert('Translation completed successfully!', 'success');
        } else {
            // Error from server
            showAlert(data.error || 'Translation failed. Please try again.', 'error');
            outputText.value = '';
            hideDetectedLanguage();
        }
        
    } catch (error) {
        console.error('Translation error:', error);
        showAlert('Network error. Please check your connection and try again.', 'error');
        outputText.value = '';
        hideDetectedLanguage();
    } finally {
        setLoadingState(false);
    }
}

// Show detected language
function showDetectedLanguage(langCode) {
    const langName = languageNames[langCode] || langCode;
    detectedLangName.textContent = langName;
    detectedLanguage.style.display = 'block';
}

// Hide detected language
function hideDetectedLanguage() {
    detectedLanguage.style.display = 'none';
}

// Set loading state
function setLoadingState(loading) {
    isTranslating = loading;
    translateBtn.disabled = loading;
    
    if (loading) {
        translateBtn.classList.add('loading');
    } else {
        translateBtn.classList.remove('loading');
    }
}

// Swap languages
function swapLanguages() {
    const tempLang = fromLang.value;
    fromLang.value = toLang.value;
    toLang.value = tempLang;
    
    // Don't swap if auto-detect is selected
    if (tempLang === 'auto') {
        fromLang.value = 'en'; // Default to English
    }
    
    // Swap text content if there's text in both areas
    if (inputText.value && outputText.value) {
        const tempText = inputText.value;
        inputText.value = outputText.value;
        outputText.value = tempText;
        updateCharCount();
    }
    
    // Hide detected language when swapping
    hideDetectedLanguage();
    
    // Add animation effect
    swapBtn.style.transform = 'rotate(180deg)';
    setTimeout(() => {
        swapBtn.style.transform = '';
    }, 300);
}

// Clear input
function clearInput() {
    inputText.value = '';
    outputText.value = '';
    updateCharCount();
    hideDetectedLanguage();
    inputText.focus();
}

// Copy output to clipboard
async function copyOutput() {
    const text = outputText.value;
    
    if (!text) {
        showAlert('No translation to copy.', 'error');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(text);
        
        // Visual feedback
        copyOutputBtn.textContent = 'Copied!';
        copyOutputBtn.classList.add('copied');
        
        setTimeout(() => {
            copyOutputBtn.textContent = 'Copy';
            copyOutputBtn.classList.remove('copied');
        }, 2000);
        
        showAlert('Translation copied to clipboard!', 'success');
    } catch (error) {
        console.error('Copy failed:', error);
        showAlert('Failed to copy to clipboard.', 'error');
    }
}

// Text-to-speech functionality with improved voice handling
function speakText(text, langCode) {
    if (!text.trim()) {
        showAlert('No text to speak.', 'error');
        return;
    }
    
    if (!speechSynthesis) {
        showAlert('Text-to-speech is not supported in your browser. The translation features will still work.', 'warning');
        return;
    }
    
    // Stop any current speech
    if (currentUtterance) {
        speechSynthesis.cancel();
    }
    
    // Create new utterance
    currentUtterance = new SpeechSynthesisUtterance(text);
    
    // Set language and voice with fallback to minimal settings
    const speechLangCode = getSpeechLangCode(langCode);
    currentUtterance.lang = speechLangCode;
    currentUtterance.rate = 0.9; // Slightly slower for better clarity
    currentUtterance.pitch = 1.0;
    currentUtterance.volume = 1.0;
    
    // Get available voices and set the best one for the language
    const voices = speechSynthesis.getVoices();
    let preferredVoice = null;
    
    if (voices && voices.length > 0) {
        // Try to find a voice that matches the exact language code
        preferredVoice = voices.find(voice => 
            voice.lang.toLowerCase() === speechLangCode.toLowerCase()
        );
        
        // If not found, try to find a voice that starts with the language code
        if (!preferredVoice) {
            const langPrefix = speechLangCode.split('-')[0];
            preferredVoice = voices.find(voice => 
                voice.lang.toLowerCase().startsWith(langPrefix.toLowerCase())
            );
        }
        
        // If still not found, use the first available voice
        if (!preferredVoice) {
            preferredVoice = voices[0];
        }
        
        // Only set the voice if we found a valid one
        if (preferredVoice) {
            try {
                currentUtterance.voice = preferredVoice;
                console.log(`Using voice: ${preferredVoice.name} for language: ${speechLangCode}`);
            } catch (error) {
                console.log('Failed to set voice, using default');
            }
        } else {
            console.log('No voice selected, using default voice');
        }
    } else {
        console.log('No voices available, using default voice');
    }
    
    // Event handlers
    currentUtterance.onstart = function() {
        // Find which button to highlight
        const isInput = text === inputText.value;
        const speakBtn = isInput ? speakInputBtn : speakOutputBtn;
        speakBtn.classList.add('speaking');
        speakBtn.textContent = '🔊';
    };
    
    currentUtterance.onend = function() {
        // Remove highlighting from both buttons
        speakInputBtn.classList.remove('speaking');
        speakOutputBtn.classList.remove('speaking');
        speakInputBtn.textContent = '🔊';
        speakOutputBtn.textContent = '🔊';
        currentUtterance = null;
    };
    
    currentUtterance.onerror = function(event) {
        console.error('Speech synthesis error:', event);
        speakInputBtn.classList.remove('speaking');
        speakOutputBtn.classList.remove('speaking');
        speakInputBtn.textContent = '🔊';
        speakOutputBtn.textContent = '🔊';
        currentUtterance = null;
        
        // Provide more specific error messages
        let errorMessage = 'Text-to-speech failed. The translation features will still work.';
        if (event.error === 'synthesis-failed') {
            errorMessage = 'Speech synthesis failed. This might be due to browser limitations. The translation features will still work.';
        } else if (event.error === 'audio-busy') {
            errorMessage = 'Audio is busy. Please wait a moment and try again.';
        } else if (event.error === 'audio-hardware') {
            errorMessage = 'Audio hardware error. Please check your speakers/headphones.';
        } else if (event.error === 'not-allowed') {
            errorMessage = 'Speech synthesis not allowed. Please check your browser permissions.';
        }
        
        showAlert(errorMessage, 'warning');
    };
    
    // Start speaking
    try {
        speechSynthesis.speak(currentUtterance);
    } catch (error) {
        console.error('Error starting speech synthesis:', error);
        showAlert('Failed to start text-to-speech. The translation features will still work.', 'warning');
    }
}

// Convert language codes for speech synthesis
function getSpeechLangCode(langCode) {
    // Handle auto-detect case
    if (langCode === 'auto') {
        return 'en-US'; // Default to English for auto-detect
    }
    
    // Map Azure language codes to speech synthesis codes
    const speechLangMap = {
        'zh-Hans': 'zh-CN',
        'zh-Hant': 'zh-TW',
        'pt': 'pt-BR',
        'es': 'es-ES',
        'en': 'en-US',
        'fr': 'fr-FR',
        'de': 'de-DE',
        'it': 'it-IT',
        'ja': 'ja-JP',
        'ko': 'ko-KR',
        'ru': 'ru-RU',
        'ar': 'ar-SA',
        'hi': 'hi-IN'
    };
    
    return speechLangMap[langCode] || langCode;
}

// Show alert message
function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    // Style the alert
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease;
    `;
    
    // Set background color based on type
    switch (type) {
        case 'success':
            alert.style.backgroundColor = '#28a745';
            break;
        case 'error':
            alert.style.backgroundColor = '#dc3545';
            break;
        case 'warning':
            alert.style.backgroundColor = '#ffc107';
            alert.style.color = '#333';
            break;
        default:
            alert.style.backgroundColor = '#17a2b8';
    }
    
    // Add to page
    document.body.appendChild(alert);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (alert.parentNode) {
                    alert.remove();
                }
            }, 300);
        }
    }, 4000);
}

// Add CSS animations for alerts
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Auto-resize textareas
function autoResizeTextarea(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
}

// Add auto-resize to input textarea
inputText.addEventListener('input', function() {
    autoResizeTextarea(this);
});

// Handle window resize for responsive design
window.addEventListener('resize', function() {
    // Reset textarea heights on resize
    autoResizeTextarea(inputText);
    autoResizeTextarea(outputText);
});

// Add some helpful keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to translate
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleTranslate();
    }
    
    // Escape to clear
    if (e.key === 'Escape') {
        clearInput();
    }
});

// Add tooltips for better UX
const tooltips = {
    'translateBtn': 'Press Ctrl+Enter to translate quickly',
    'swapBtn': 'Swap source and target languages',
    'clearInput': 'Clear all text (Escape key)',
    'copyOutput': 'Copy translation to clipboard',
    'speakInput': 'Listen to input text',
    'speakOutput': 'Listen to translation'
};

// Add tooltip functionality
Object.entries(tooltips).forEach(([id, text]) => {
    const element = document.getElementById(id);
    if (element) {
        element.title = text;
    }
});
