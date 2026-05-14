import pandas as pd
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import seaborn as sns
from pymongo import MongoClient
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingRegressor
from sklearn.metrics import classification_report, confusion_matrix, mean_squared_error, r2_score
from sklearn.decomposition import PCA
import joblib
import warnings
warnings.filterwarnings('ignore')

plt.style.use('dark_background')

# ── 1. Connect to MongoDB Atlas ──────────────────────────────
MONGO_URI = 'mongodb+srv://pranjalsingh9014_db_user:Ulb8Nha91rgxW9oy@cluster0.zdplwge.mongodb.net/studywise?retryWrites=true&w=majority'
client       = MongoClient(MONGO_URI)
db           = client['studywise']
progress_col = db['progresses']
print(f'✅ Connected — {progress_col.count_documents({})} progress docs found')

# ── 2. Extract + Augment Data ────────────────────────────────
records = []
for doc in progress_col.find():
    user_id = str(doc['userId'])
    for s in doc.get('subjects', []):
        qs = s.get('quizScores', [])
        is_ = s.get('interviewScores', [])
        cm = s.get('completedModules', [])
        records.append({
            'userId': user_id, 'subject': s['subject'],
            'quiz_attempts': len(qs),
            'quiz_avg':      round(np.mean(qs), 2)         if qs  else 0,
            'quiz_best':     max(qs)                        if qs  else 0,
            'interview_avg': round(np.mean(is_) * 10, 2)   if is_ else 0,
            'modules_done':  len(cm),
            'has_roadmap':   int('Roadmap' in cm),
            'has_pyq':       int('Previous Year Questions' in cm),
            'has_assessment':int('Review and Assessment' in cm),
        })

np.random.seed(42)
subjects = [
    'Engineering Mathematics I','Engineering Physics','Programming for Problem Solving (C)',
    'Basic Electrical Engineering','Computer Organization & Architecture',
    'Data Structures & Algorithms','Operating Systems','Machine Learning',
    'Artificial Intelligence','Big Data Analytics','Data Science','Cloud Computing'
]
for i in range(200):
    subj = np.random.choice(subjects)
    qa   = np.random.randint(0, 6)
    qavg = round(np.random.uniform(10, 95), 1) if qa > 0 else 0
    ia   = np.random.randint(0, 4)
    records.append({
        'userId': f'synthetic_{i}', 'subject': subj,
        'quiz_attempts':  qa,
        'quiz_avg':       qavg,
        'quiz_best':      round(min(qavg + np.random.uniform(0,10), 100), 1) if qa > 0 else 0,
        'interview_avg':  round(np.random.uniform(0, 100), 1) if ia > 0 else 0,
        'modules_done':   np.random.randint(0, 4),
        'has_roadmap':    np.random.randint(0, 2),
        'has_pyq':        np.random.randint(0, 2),
        'has_assessment': np.random.randint(0, 2),
    })

df = pd.DataFrame(records)
df['overall_score'] = (df['quiz_avg'] * 0.6 + df['interview_avg'] * 0.4).round(2)
df['difficulty']    = pd.cut(df['quiz_avg'], bins=[-1,30,55,75,101], labels=['Hard','Medium','Easy','Mastered'])
df['performance']   = pd.cut(df['overall_score'], bins=[-1,25,50,75,101], labels=['Poor','Average','Good','Excellent'])
print(f'✅ Dataset ready — {len(df)} records, {df["subject"].nunique()} subjects')

# ── 3. EDA Charts ────────────────────────────────────────────
fig, axes = plt.subplots(2, 3, figsize=(18, 10))
fig.suptitle('StudyWise AI — Exploratory Data Analysis', fontsize=16, fontweight='bold', color='white')
fig.patch.set_facecolor('#0d1526')
for ax in axes.flat: ax.set_facecolor('#0d1526')

axes[0,0].hist(df[df['quiz_avg']>0]['quiz_avg'], bins=20, color='#3b82f6', edgecolor='#1e3a5f', alpha=0.85)
axes[0,0].set_title('Quiz Score Distribution', color='white'); axes[0,0].set_xlabel('Avg Quiz Score (%)', color='#94a3b8'); axes[0,0].tick_params(colors='#94a3b8')

diff_counts = df['difficulty'].value_counts()
axes[0,1].pie(diff_counts, labels=diff_counts.index, autopct='%1.1f%%',
              colors=['#f87171','#fbbf24','#60a5fa','#34d399'], startangle=90, textprops={'color':'white'})
axes[0,1].set_title('Subject Difficulty Breakdown', color='white')

subj_avg = df.groupby('subject')['quiz_avg'].mean().sort_values()
axes[0,2].barh(subj_avg.index, subj_avg.values, color='#8b5cf6', alpha=0.85)
axes[0,2].set_title('Avg Quiz Score by Subject', color='white'); axes[0,2].set_xlabel('Score (%)', color='#94a3b8'); axes[0,2].tick_params(colors='#94a3b8')

axes[1,0].hist(df['modules_done'], bins=5, color='#34d399', edgecolor='#0f2a1f', alpha=0.85)
axes[1,0].set_title('Modules Completed', color='white'); axes[1,0].set_xlabel('Modules', color='#94a3b8'); axes[1,0].tick_params(colors='#94a3b8')

sc = axes[1,1].scatter(df['quiz_avg'], df['interview_avg'], c=df['modules_done'], cmap='plasma', alpha=0.6, s=30)
plt.colorbar(sc, ax=axes[1,1], label='Modules Done')
axes[1,1].set_title('Quiz vs Interview Score', color='white'); axes[1,1].set_xlabel('Quiz Avg (%)', color='#94a3b8'); axes[1,1].set_ylabel('Interview Avg (%)', color='#94a3b8'); axes[1,1].tick_params(colors='#94a3b8')

perf_counts = df['performance'].value_counts()
axes[1,2].bar(perf_counts.index, perf_counts.values, color=['#f87171','#fbbf24','#60a5fa','#34d399'][:len(perf_counts)], alpha=0.85)
axes[1,2].set_title('Performance Distribution', color='white'); axes[1,2].tick_params(colors='#94a3b8')

plt.tight_layout()
plt.savefig('eda_analysis.png', dpi=150, bbox_inches='tight', facecolor='#0d1526')
plt.close()
print('✅ EDA chart saved → eda_analysis.png')

# Correlation heatmap
fig, ax = plt.subplots(figsize=(10, 7)); fig.patch.set_facecolor('#0d1526'); ax.set_facecolor('#0d1526')
numeric_cols = ['quiz_attempts','quiz_avg','quiz_best','interview_avg','modules_done','has_roadmap','has_pyq','has_assessment','overall_score']
sns.heatmap(df[numeric_cols].corr(), annot=True, fmt='.2f', cmap='coolwarm', ax=ax, linewidths=0.5, linecolor='#1e293b', annot_kws={'size':9})
ax.set_title('Feature Correlation Heatmap', color='white', fontsize=14); ax.tick_params(colors='#94a3b8')
plt.tight_layout()
plt.savefig('correlation_heatmap.png', dpi=150, bbox_inches='tight', facecolor='#0d1526')
plt.close()
print('✅ Correlation heatmap saved → correlation_heatmap.png')

# ── 4. Model 1: Random Forest Difficulty Classifier ──────────
df_m = df[df['quiz_avg'] > 0].copy()
le_diff = LabelEncoder()
df_m['difficulty_enc'] = le_diff.fit_transform(df_m['difficulty'])
features = ['quiz_attempts','quiz_avg','quiz_best','interview_avg','modules_done','has_roadmap','has_pyq','has_assessment']
X, y = df_m[features], df_m['difficulty_enc']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)
rf = RandomForestClassifier(n_estimators=100, max_depth=6, random_state=42)
rf.fit(X_train, y_train)
y_pred = rf.predict(X_test)
acc = rf.score(X_test, y_test) * 100
print(f'\n✅ Model 1 — Random Forest Difficulty Classifier')
print(f'   Accuracy: {acc:.1f}%')
print(classification_report(y_test, y_pred, target_names=le_diff.classes_))

fig, axes = plt.subplots(1, 2, figsize=(14, 5)); fig.patch.set_facecolor('#0d1526')
for ax in axes: ax.set_facecolor('#0d1526')
fig.suptitle('Random Forest — Difficulty Classifier', fontsize=14, color='white')
imp = pd.Series(rf.feature_importances_, index=features).sort_values()
axes[0].barh(imp.index, imp.values, color='#3b82f6', alpha=0.85); axes[0].set_title('Feature Importance', color='white'); axes[0].tick_params(colors='#94a3b8')
cm = confusion_matrix(y_test, y_pred)
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', ax=axes[1], xticklabels=le_diff.classes_, yticklabels=le_diff.classes_)
axes[1].set_title('Confusion Matrix', color='white'); axes[1].set_xlabel('Predicted', color='#94a3b8'); axes[1].set_ylabel('Actual', color='#94a3b8'); axes[1].tick_params(colors='#94a3b8')
plt.tight_layout(); plt.savefig('rf_results.png', dpi=150, bbox_inches='tight', facecolor='#0d1526'); plt.close()
print('✅ RF chart saved → rf_results.png')
joblib.dump(rf, 'difficulty_classifier.pkl'); joblib.dump(le_diff, 'difficulty_label_encoder.pkl')
print('✅ Model saved → difficulty_classifier.pkl')

# ── 5. Model 2: Gradient Boosting Performance Predictor ──────
X2 = df[['quiz_attempts','quiz_best','interview_avg','modules_done','has_roadmap','has_pyq','has_assessment']]
y2 = df['overall_score']
X2_train, X2_test, y2_train, y2_test = train_test_split(X2, y2, test_size=0.25, random_state=42)
gb = GradientBoostingRegressor(n_estimators=150, learning_rate=0.08, max_depth=4, random_state=42)
gb.fit(X2_train, y2_train)
y2_pred = gb.predict(X2_test)
rmse = np.sqrt(mean_squared_error(y2_test, y2_pred))
r2   = r2_score(y2_test, y2_pred)
print(f'\n✅ Model 2 — Gradient Boosting Performance Predictor')
print(f'   RMSE: {rmse:.2f}  |  R²: {r2:.4f}')

fig, ax = plt.subplots(figsize=(8, 5)); fig.patch.set_facecolor('#0d1526'); ax.set_facecolor('#0d1526')
ax.scatter(y2_test, y2_pred, alpha=0.6, color='#8b5cf6', s=40)
ax.plot([0,100],[0,100], 'r--', linewidth=1.5, label='Perfect Prediction')
ax.set_xlabel('Actual Score (%)', color='#94a3b8'); ax.set_ylabel('Predicted Score (%)', color='#94a3b8')
ax.set_title(f'Actual vs Predicted  (R²={r2:.3f})', color='white'); ax.legend(); ax.tick_params(colors='#94a3b8')
plt.tight_layout(); plt.savefig('gb_results.png', dpi=150, bbox_inches='tight', facecolor='#0d1526'); plt.close()
print('✅ GB chart saved → gb_results.png')
joblib.dump(gb, 'performance_predictor.pkl')
print('✅ Model saved → performance_predictor.pkl')

# ── 6. Model 3: KNN Recommendation Engine ────────────────────
le_subj = LabelEncoder()
df['subject_enc'] = le_subj.fit_transform(df['subject'])
sp = df.groupby('subject').agg(avg_quiz=('quiz_avg','mean'), avg_interview=('interview_avg','mean'), avg_modules=('modules_done','mean'), attempts=('quiz_attempts','mean')).reset_index()
scaler = StandardScaler()
X_knn  = scaler.fit_transform(sp[['avg_quiz','avg_interview','avg_modules','attempts']])
y_knn  = le_subj.transform(sp['subject'])
knn = KNeighborsClassifier(n_neighbors=3, metric='euclidean')
knn.fit(X_knn, y_knn)

def recommend(subject, top_n=3):
    if subject not in sp['subject'].values: return []
    idx = sp[sp['subject']==subject].index[0]
    _, indices = knn.kneighbors(X_knn[idx].reshape(1,-1), n_neighbors=top_n+1)
    return [sp.iloc[i]['subject'] for i in indices[0] if sp.iloc[i]['subject'] != subject][:top_n]

print(f'\n✅ Model 3 — KNN Recommendation Engine')
for test_subj in ['Machine Learning', 'Data Science', 'Operating Systems']:
    recs = recommend(test_subj)
    print(f'   "{test_subj}" → {recs}')

# PCA subject map
pca  = PCA(n_components=2)
X_2d = pca.fit_transform(X_knn)
fig, ax = plt.subplots(figsize=(11, 7)); fig.patch.set_facecolor('#0d1526'); ax.set_facecolor('#0d1526')
ax.scatter(X_2d[:,0], X_2d[:,1], c=range(len(sp)), cmap='plasma', s=130, alpha=0.85, zorder=3)
for i, row in sp.iterrows():
    ax.annotate(row['subject'], (X_2d[i,0], X_2d[i,1]), fontsize=8, color='white', alpha=0.9, xytext=(6,6), textcoords='offset points')
ax.set_title('Subject Similarity Map (PCA 2D)', color='white', fontsize=13)
ax.set_xlabel('PCA Component 1', color='#94a3b8'); ax.set_ylabel('PCA Component 2', color='#94a3b8'); ax.tick_params(colors='#94a3b8'); ax.grid(alpha=0.1)
plt.tight_layout(); plt.savefig('subject_similarity_map.png', dpi=150, bbox_inches='tight', facecolor='#0d1526'); plt.close()
print('✅ PCA map saved → subject_similarity_map.png')

joblib.dump(knn, 'knn_recommender.pkl'); joblib.dump(scaler, 'knn_scaler.pkl'); joblib.dump(le_subj, 'knn_label_encoder.pkl')
print('✅ KNN models saved')

# ── 7. Summary ───────────────────────────────────────────────
print('\n' + '='*55)
print('       StudyWise AI — ML Pipeline Complete')
print('='*55)
print(f'  Dataset        : {len(df)} records | {df["subject"].nunique()} subjects')
print(f'  Model 1 RF     : Accuracy = {acc:.1f}%')
print(f'  Model 2 GB     : RMSE={rmse:.2f} | R²={r2:.4f}')
print(f'  Model 3 KNN    : k=3, {len(sp)} subjects indexed')
print()
print('  Charts saved:')
print('    eda_analysis.png')
print('    correlation_heatmap.png')
print('    rf_results.png')
print('    gb_results.png')
print('    subject_similarity_map.png')
print()
print('  Models saved:')
print('    difficulty_classifier.pkl')
print('    performance_predictor.pkl')
print('    knn_recommender.pkl')
print('='*55)
