let currentMode = 'simple';

const modeInfo = {
    simple: {
        title: 'Simple Chatbot',
        description: 'Have a conversation with the AI'
    },
    memory: {
        title: 'Memory Chatbot',
        description: 'Maintains conversation history for context'
    },
    coding: {
        title: 'AI Coding Assistant',
        description: 'Get expert programming help with code examples'
    },
    tutor: {
        title: 'AI Tutor',
        description: 'Learn concepts explained step-by-step'
    },
    image: {
        title: 'Image Analysis',
        description: 'Upload an image and ask questions about it'
    },
    file: {
        title: 'File Q&A',
        description: 'Upload a document and ask questions about its content'
    }
};

// DOM Elements
const modeButtons = document.querySelectorAll('.mode-btn');
const resetBtn = document.getElementById('resetBtn');
const sendBtn = document.getElementById('sendBtn');
const userInput = document.getElementById('userInput');
const chatMessages = document.getElementById('chatMessages');
const loadingIndicator = document.getElementById('loadingIndicator');
const modeTitle = document.getElementById('modeTitle');
const modeDesc = document.getElementById('modeDesc');

// Input sections
const textInputSection = document.getElementById('textInputSection');
const imageInputSection = document.getElementById('imageInputSection');
const fileInputSection = document.getElementById('fileInputSection');

const analyzeBtn = document.getElementById('analyzeBtn');
const askBtn = document.getElementById('askBtn');
const imageInput = document.getElementById('imageInput');
const fileInput = document.getElementById('fileInput');
const imagePrompt = document.getElementById('imagePrompt');
const fileQuestion = document.getElementById('fileQuestion');

// Event Listeners
modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        switchMode(btn.dataset.mode);
    });
});

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

sendBtn.addEventListener('click', sendMessage);
analyzeBtn.addEventListener('click', analyzeImage);
askBtn.addEventListener('click', askQuestion);
resetBtn.addEventListener('click', resetHistory);

// Mode Switching
function switchMode(mode) {
    currentMode = mode;
    
    // Update active button
    modeButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
    
    // Update title and description
    modeTitle.textContent = modeInfo[mode].title;
    modeDesc.textContent = modeInfo[mode].description;
    
    // Clear messages and show welcome
    clearMessages();
    showWelcome();
    
    // Show appropriate input section
    textInputSection.classList.add('hidden');
    imageInputSection.classList.add('hidden');
    fileInputSection.classList.add('hidden');
    
    if (mode === 'image') {
        imageInputSection.classList.remove('hidden');
    } else if (mode === 'file') {
        fileInputSection.classList.remove('hidden');
    } else {
        textInputSection.classList.remove('hidden');
        userInput.focus();
    }
}

// Send Message
async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, 'user');
    userInput.value = '';
    
    showLoading(true);
    
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                mode: currentMode
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            addMessage(data.response, 'bot');
        } else {
            addMessage('Error: ' + (data.error || 'Something went wrong'), 'bot');
        }
    } catch (error) {
        addMessage('Error: ' + error.message, 'bot');
    } finally {
        showLoading(false);
        userInput.focus();
    }
}

// Analyze Image
async function analyzeImage() {
    const file = imageInput.files[0];
    const prompt = imagePrompt.value.trim();
    
    if (!file) {
        alert('Please select an image');
        return;
    }
    
    if (!prompt) {
        alert('Please enter a question about the image');
        return;
    }
    
    const formData = new FormData();
    formData.append('image', file);
    formData.append('prompt', prompt);
    
    addMessage(`Image: ${file.name}\nQuestion: ${prompt}`, 'user');
    imageInput.value = '';
    imagePrompt.value = '';
    
    showLoading(true);
    
    try {
        const response = await fetch('/api/image-analysis', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (response.ok) {
            addMessage(data.response, 'bot');
        } else {
            addMessage('Error: ' + (data.error || 'Something went wrong'), 'bot');
        }
    } catch (error) {
        addMessage('Error: ' + error.message, 'bot');
    } finally {
        showLoading(false);
    }
}

// Ask File Question
async function askQuestion() {
    const file = fileInput.files[0];
    const question = fileQuestion.value.trim();
    
    if (!file) {
        alert('Please select a file');
        return;
    }
    
    if (!question) {
        alert('Please enter a question');
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('question', question);
    
    addMessage(`File: ${file.name}\nQuestion: ${question}`, 'user');
    fileInput.value = '';
    fileQuestion.value = '';
    
    showLoading(true);
    
    try {
        const response = await fetch('/api/file-qa', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (response.ok) {
            addMessage(data.response, 'bot');
        } else {
            addMessage('Error: ' + (data.error || 'Something went wrong'), 'bot');
        }
    } catch (error) {
        addMessage('Error: ' + error.message, 'bot');
    } finally {
        showLoading(false);
    }
}

// Add Message to Chat
function addMessage(content, sender) {
    const messageEl = document.createElement('div');
    messageEl.className = `message ${sender}`;
    
    const contentEl = document.createElement('div');
    contentEl.className = 'message-content';
    
    // Format content for better readability
    contentEl.textContent = content;
    
    messageEl.appendChild(contentEl);
    chatMessages.appendChild(messageEl);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show/Hide Loading
function showLoading(show) {
    if (show) {
        loadingIndicator.classList.remove('hidden');
    } else {
        loadingIndicator.classList.add('hidden');
    }
}

// Clear Messages
function clearMessages() {
    chatMessages.innerHTML = '';
}

// Show Welcome Message
function showWelcome() {
    const welcome = document.createElement('div');
    welcome.className = 'welcome-message';
    welcome.innerHTML = `
        <h3>Welcome to ${modeInfo[currentMode].title}! 🤖</h3>
        <p>${modeInfo[currentMode].description}</p>
        <p style="color: #999; font-size: 12px; margin-top: 10px;">Start by sending a message or uploading a file/image.</p>
    `;
    chatMessages.appendChild(welcome);
}

// Reset History
async function resetHistory() {
    if (!confirm('Clear conversation history for this mode?')) {
        return;
    }
    
    try {
        const response = await fetch('/api/reset-history', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ mode: currentMode })
        });
        
        if (response.ok) {
            clearMessages();
            showWelcome();
            alert('History cleared!');
        }
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

// Initialize
window.addEventListener('load', () => {
    switchMode('simple');
});
