from flask import Flask, render_template, request, jsonify
import google.generativeai as genai
from PIL import Image
import os
import io
import base64

# Configure API
API_KEY = os.getenv('GEMINI_API_KEY', 'AIzaSyBmBhLV1Wf4iC0ksouaiwOoXyvIsXySa-A')
genai.configure(api_key=API_KEY)

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Store chat histories for different modes
chat_histories = {
    'memory': None,
    'coding': None,
    'tutor': None
}

model = genai.GenerativeModel('gemini-flash-latest')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        mode = data.get('mode', 'simple')
        user_input = data.get('message', '')
        
        if mode == 'simple':
            response = model.generate_content(user_input)
            return jsonify({'response': response.text})
        
        elif mode == 'memory':
            if chat_histories['memory'] is None:
                chat_histories['memory'] = model.start_chat(history=[])
            response = chat_histories['memory'].send_message(user_input)
            return jsonify({'response': response.text})
        
        elif mode == 'coding':
            if chat_histories['coding'] is None:
                chat_histories['coding'] = model.start_chat(history=[])
            prompt = f"""You are an expert programming assistant.
Explain clearly with examples and complete code.

Question: {user_input}"""
            response = chat_histories['coding'].send_message(prompt)
            return jsonify({'response': response.text})
        
        elif mode == 'tutor':
            if chat_histories['tutor'] is None:
                chat_histories['tutor'] = model.start_chat(history=[])
            prompt = f"""You are a friendly AI tutor.
Explain concepts step-by-step for beginners.

Question: {user_input}"""
            response = chat_histories['tutor'].send_message(prompt)
            return jsonify({'response': response.text})
        
        else:
            return jsonify({'error': 'Invalid mode'}), 400
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/image-analysis', methods=['POST'])
def image_analysis():
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image provided'}), 400
        
        file = request.files['image']
        prompt = request.form.get('prompt', 'Analyze this image')
        
        image = Image.open(file.stream)
        response = model.generate_content([prompt, image])
        
        return jsonify({'response': response.text})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/file-qa', methods=['POST'])
def file_qa():
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        question = request.form.get('question', '')
        
        file_content = file.read().decode('utf-8')
        prompt = f"""Answer the question using the document below.

DOCUMENT:
{file_content}

QUESTION:
{question}"""
        
        response = model.generate_content(prompt)
        return jsonify({'response': response.text})
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/reset-history', methods=['POST'])
def reset_history():
    try:
        mode = request.json.get('mode', '')
        if mode in chat_histories:
            chat_histories[mode] = None
            return jsonify({'success': True})
        return jsonify({'error': 'Invalid mode'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
