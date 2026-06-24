from flask import Flask, request, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

@app.route('/', methods=['GET'])
def read_root():
    return jsonify({"message": "Welcome to CareerForge AI Service API"})

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy"})

import PyPDF2
import random

@app.route('/api/analyze-resume', methods=['POST'])
def analyze_resume():
    if 'resume' not in request.files:
        return jsonify({"error": "No resume file provided"}), 400
        
    file = request.files['resume']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    extracted_text = ""
    try:
        # If it's a PDF, extract text to prove we read it
        if file.filename.lower().endswith('.pdf'):
            reader = PyPDF2.PdfReader(file)
            for page in reader.pages:
                extracted_text += page.extract_text() + " "
    except Exception as e:
        print(f"Error reading PDF: {e}")

    # For MVP, we still return mock data, but we can base the score slightly on length of text!
    base_score = 65
    if len(extracted_text) > 1000:
        base_score += 15
    elif len(extracted_text) > 500:
        base_score += 10
        
    score = base_score + random.randint(0, 15)
    
    return jsonify({
        "score": min(score, 100),
        "feedback": "We successfully parsed your resume! " + ("It looks detailed." if len(extracted_text) > 500 else "It seems a bit short. Consider adding more details."),
        "skills_matched": ["Python", "React", "SQL"] if len(extracted_text) > 0 else ["No skills found"],
        "skills_missing": ["Docker", "Kubernetes", "AWS"]
    })

import sys
import io

@app.route('/api/execute-code', methods=['POST'])
def execute_code():
    data = request.json
    code = data.get('code', '')
    
    old_stdout = sys.stdout
    redirected_output = sys.stdout = io.StringIO()
    
    try:
        # DO NOT DO THIS IN PRODUCTION! This is highly insecure and only for local MVP purposes.
        exec(code)
        output = redirected_output.getvalue()
    except Exception as e:
        output = str(e)
    finally:
        sys.stdout = old_stdout
        
    return jsonify({"output": output})

@app.route('/api/evaluate-speech', methods=['POST'])
def evaluate_speech():
    data = request.json
    text = data.get('text', '')
    
    if not text:
        return jsonify({"score": 0, "reply": "I couldn't hear anything. Please try speaking again."})
        
    word_count = len(text.split())
    
    # Mock evaluation logic based on word count
    if word_count > 30:
        score = random.randint(8, 10)
        reply = "Excellent answer! You spoke fluently, used good vocabulary, and provided a detailed explanation of the technical challenge."
    elif word_count > 10:
        score = random.randint(5, 7)
        reply = "Good attempt. You got the point across, but you could try to expand on your answer with more specific details to get a higher score."
    else:
        score = random.randint(2, 4)
        reply = "That was a bit too short. Try to speak in complete sentences and elaborate on your experience."
        
    return jsonify({
        "score": score,
        "reply": reply
    })

@app.route('/api/mock-interview/chat', methods=['POST'])
def mock_interview_chat():
    data = request.json
    role = data.get('role', 'Software Engineer')
    message = data.get('message', '').lower()
    
    # Mock responses
    if len(message) < 10:
        reply = "Could you elaborate a bit more on that?"
    elif 'experience' in message or 'worked' in message:
        reply = f"That's interesting experience for a {role}. Can you tell me about a specific challenge you faced?"
    elif 'python' in message or 'react' in message or 'java' in message:
        reply = "Great technical stack. How do you handle performance bottlenecks in those technologies?"
    else:
        replies = [
            "I see. How does that approach scale?",
            "Can you explain the trade-offs of that decision?",
            "Interesting. What would you do differently next time?",
            "How did you measure the success of that?"
        ]
        reply = random.choice(replies)
        
    import time
    time.sleep(1) # Simulate AI thinking time
    
    return jsonify({"reply": reply})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000)
