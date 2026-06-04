# BankML Pro — Bank Marketing Prediction Dashboard

A premium, responsive Flask web app for visualising and interacting with a supervised machine learning model trained on the **Bank Marketing Dataset**.

## 📁 Project Structure

```
bank_project/
├── app.py                  ← Flask backend + ML model
├── bank.pkl                ← Your trained model (place here)
├── requirements.txt
├── templates/
│   ├── base.html           ← Shared navbar/footer layout
│   ├── index.html          ← Landing page
│   ├── dashboard.html      ← Analytics dashboard
│   └── predict.html        ← Prediction form
└── static/
    ├── css/main.css        ← Premium light theme
    └── js/
        ├── main.js         ← Shared utilities
        ├── dashboard.js    ← Chart.js charts
        └── predict.js      ← Prediction form logic
```

## 🚀 Quick Start

### 1. Install dependencies
```bash
pip install -r requirements.txt
```

### 2. Add your model
Place your `bank.pkl` file in the root of `bank_project/`. The app supports:
- A raw scikit-learn model (e.g. `RandomForestClassifier`)
- A dictionary with keys: `model`, `encoders`, `feature_names`, `scaler`

### 3. Run the app
```bash
python app.py
```

Open your browser at **http://localhost:5000**

## 🎯 Features

| Page | Description |
|------|-------------|
| **/** | Hero landing page with stats counter animation |
| **/dashboard** | Live KPIs, Feature Importance bar chart, Confusion Matrix, Radar chart |
| **/predict** | Customer form → real-time prediction with probability bars |

## 🔌 API Endpoints

| Route | Method | Description |
|-------|--------|-------------|
| `/api/stats` | GET | Model metrics, confusion matrix, feature importances |
| `/api/predict` | POST | Accept customer JSON, return prediction + probabilities |
| `/api/feature_options` | GET | Categorical dropdown options |

## 📊 Model Info

- **Algorithm:** Random Forest Classifier
- **Features:** 16 (age, job, balance, duration, campaign, etc.)
- **Target:** Term deposit subscription (yes/no)
- **Accuracy:** ~87.5%

## 🎨 Tech Stack

- **Backend:** Python 3.10+, Flask, scikit-learn
- **Frontend:** HTML5, CSS3 (custom design system), Vanilla JS, Chart.js
- **Fonts:** Inter + Sora (Google Fonts)
- **Theme:** Premium light theme with blue/violet accent palette
