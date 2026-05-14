"""
StudyWise AI — ML Flask API
Serves predictions from trained ML models to the Next.js app.

Run: python ml_api.py
Endpoints:
  POST /predict/difficulty     — predict subject difficulty
  POST /predict/performance    — predict overall performance score
  POST /recommend              — get KNN subject recommendations
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Load models
try:
    rf      = joblib.load('difficulty_classifier.pkl')
    le_diff = joblib.load('difficulty_label_encoder.pkl')
    gb      = joblib.load('performance_predictor.pkl')
    knn     = joblib.load('knn_recommender.pkl')
    scaler  = joblib.load('knn_scaler.pkl')
    le_subj = joblib.load('knn_label_encoder.pkl')
    print('✅ All models loaded')
except Exception as e:
    print(f'⚠️  Models not found. Run the notebook first. ({e})')


@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'service': 'StudyWise ML API'})


@app.route('/predict/difficulty', methods=['POST'])
def predict_difficulty():
    """
    Body: { quiz_attempts, quiz_avg, quiz_best, interview_avg,
            modules_done, has_roadmap, has_pyq, has_assessment }
    Returns: { difficulty: "Hard"|"Medium"|"Easy"|"Mastered", confidence: float }
    """
    data = request.json
    features = np.array([[
        data.get('quiz_attempts', 0),
        data.get('quiz_avg', 0),
        data.get('quiz_best', 0),
        data.get('interview_avg', 0),
        data.get('modules_done', 0),
        data.get('has_roadmap', 0),
        data.get('has_pyq', 0),
        data.get('has_assessment', 0),
    ]])
    pred       = rf.predict(features)[0]
    proba      = rf.predict_proba(features)[0]
    difficulty = le_diff.inverse_transform([pred])[0]
    confidence = round(float(np.max(proba)) * 100, 1)
    return jsonify({'difficulty': difficulty, 'confidence': confidence})


@app.route('/predict/performance', methods=['POST'])
def predict_performance():
    """
    Body: { quiz_attempts, quiz_best, interview_avg,
            modules_done, has_roadmap, has_pyq, has_assessment }
    Returns: { predicted_score: float, grade: str }
    """
    data = request.json
    features = np.array([[
        data.get('quiz_attempts', 0),
        data.get('quiz_best', 0),
        data.get('interview_avg', 0),
        data.get('modules_done', 0),
        data.get('has_roadmap', 0),
        data.get('has_pyq', 0),
        data.get('has_assessment', 0),
    ]])
    score = round(float(gb.predict(features)[0]), 1)
    score = max(0, min(100, score))
    grade = 'Excellent' if score >= 75 else 'Good' if score >= 50 else 'Average' if score >= 25 else 'Poor'
    return jsonify({'predicted_score': score, 'grade': grade})


@app.route('/recommend', methods=['POST'])
def recommend():
    """
    Body: { avg_quiz, avg_interview, avg_modules, attempts }
    Returns: { recommendations: [subject1, subject2, subject3] }
    """
    data = request.json
    vec  = scaler.transform([[
        data.get('avg_quiz', 0),
        data.get('avg_interview', 0),
        data.get('avg_modules', 0),
        data.get('attempts', 0),
    ]])
    dists, indices = knn.kneighbors(vec, n_neighbors=4)
    recs = [le_subj.inverse_transform([i])[0] for i in indices[0][1:]]
    return jsonify({'recommendations': recs})


if __name__ == '__main__':
    app.run(port=5001, debug=True)
