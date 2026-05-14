# AI Chatbot - Web Frontend

A beautiful, modern web interface for the AI Chatbot with multiple modes and features.

## Features

- **Simple Chat**: One-off conversations with the AI
- **Memory Chat**: Maintains conversation history for context-aware responses
- **Code Helper**: Get expert programming assistance with code examples
- **AI Tutor**: Learn concepts explained step-by-step for beginners
- **Image Analysis**: Upload images and ask questions about their content
- **File Q&A**: Upload documents and ask questions about their content

## Project Structure

```
ai chat bot/
├── app.py                 # Flask backend server
├── be.py                  # Original backend logic
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Main HTML template
└── static/
    ├── style.css         # Styling
    └── script.js         # Frontend JavaScript
```

## Setup & Installation

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Set API Key (Optional)
If you don't have the API key in the code, set it as an environment variable:

**Windows (PowerShell):**
```powershell
$env:GEMINI_API_KEY = "your-api-key-here"
```

**Windows (Command Prompt):**
```cmd
set GEMINI_API_KEY=your-api-key-here
```

**Mac/Linux:**
```bash
export GEMINI_API_KEY="your-api-key-here"
```

### 3. Run the Application
```bash
python app.py
```

The application will start on `http://localhost:5000`

### 4. Open in Browser
Navigate to `http://localhost:5000` in your web browser

## Usage

1. **Select a Mode**: Click on one of the mode buttons in the left sidebar
2. **For Text Modes** (Simple, Memory, Code, Tutor):
   - Type your message in the input field
   - Press Enter or click Send button
3. **For Image Analysis**:
   - Select an image file
   - Type your question about the image
   - Click Analyze
4. **For File Q&A**:
   - Select a text or PDF document
   - Type your question
   - Click Ask

## Features Explained

### Simple Chat
- Fresh conversation each time
- No memory between messages
- Best for quick questions

### Memory Chat
- Maintains conversation history
- AI remembers context from previous messages
- Better for detailed discussions

### Code Helper
- Specialized for programming questions
- Provides complete code examples
- Includes explanations and best practices

### AI Tutor
- Beginner-friendly explanations
- Step-by-step learning
- Breaks down complex concepts

### Image Analysis
- Describe what you see in images
- Answer questions about image content
- Supports common image formats (PNG, JPG, etc.)

### File Q&A
- Upload documents (TXT format)
- Ask specific questions about content
- Great for research and reference documents

## Keyboard Shortcuts

- **Enter**: Send message (in text modes)
- **Shift + Enter**: New line (in text modes)

## Troubleshooting

**Port already in use:**
```bash
python app.py --port 5001
```

**Module not found errors:**
Make sure you've installed all dependencies:
```bash
pip install -r requirements.txt
```

**API Key errors:**
- Verify your API key is valid
- Check environment variable is set correctly
- Ensure the API key is included in app.py

## API Endpoints

- `GET /` - Main page
- `POST /api/chat` - Send text message
- `POST /api/image-analysis` - Analyze image
- `POST /api/file-qa` - Ask question about file
- `POST /api/reset-history` - Clear conversation history

## Notes

- Each mode maintains separate conversation history (except Simple Chat)
- Clear history between modes to avoid mixing contexts
- Maximum file size: 16MB
- Supported image formats: PNG, JPG, JPEG, GIF, WebP
