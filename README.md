# 📌 CyberGuard – URL vs Non-URL Threat Analysis

## 🚀 Project Overview
CyberGuard is a web-based threat analysis system that detects and evaluates potential cyber threats in messages. It focuses on analyzing URL-based and non-URL-based threats, computing risk scores, and presenting insights through interactive visualizations.

---

## 🎯 Features

### 🔍 Threat Detection
- Detects presence of URLs in messages  
- Identifies suspicious keywords (e.g., urgent, password, login, bank, free, verify)  
- Differentiates between URL vs Non-URL threats  

---

### ⚠️ Risk Score Engine
Each message is assigned a risk score (0–100) based on:

- Base Score:
  - Safe → 0  
  - Unknown → 10  

- URL Presence → +40  
- Suspicious Keywords → +15 each  
- Score capped at 100  

---

### 📊 Data Visualization
- Pie Charts (Threat Distribution)  
- Bar Charts (Threat Types)  
- Line Charts (Trend Analysis)  
- Radar Charts (Source Analysis)  

---

### 📋 Data Table
- Displays processed dataset  
- Includes Risk Score column with color coding:
  - 🟢 Green → Low Risk (0–30)  
  - 🟡 Yellow → Medium Risk (31–70)  
  - 🔴 Red → High Risk (71–100)  

---

### 📤 Export Feature
- Export processed dataset as CSV file  
- Useful for reporting and further analysis  

---

### 💡 Insights Section
AI-driven insights such as:
- Messages with URLs are more likely to be threats  
- Top keywords triggering high risk  
- Average risk score comparison (URL vs Non-URL)  

---

## 🛠️ Tech Stack
- Frontend: React.js  
- Build Tool: Vite  
- Charts: Recharts / Chart.js  
- Data Processing: JavaScript (Custom utilities)  

---

## 📂 Project Structure
cyberguard/
│── src/
│ ├── components/
│ │ ├── Charts/
│ │ ├── DataTable.jsx
│ │ ├── Insights.jsx
│ │ └── DashboardOverview.jsx
│ ├── utils/
│ │ ├── dataProcessor.js
│ │ └── urlDetector.js
│ ├── data/
│ │ └── sampleDataset.js
│ └── App.jsx
│
│── public/
│── README.md
│── package.json

---

## ⚙️ How It Works

1. Upload or load dataset  
2. Data is cleaned and processed  
3. URL detection & keyword analysis applied  
4. Risk score calculated  
5. Data visualized and insights generated  

---

## 🧪 Verification

- ✔ Risk score correctly computed (0–100)  
- ✔ URL vs Non-URL comparison working  
- ✔ CSV export functioning  
- ✔ Insights dynamically generated  

---

## 📌 Future Enhancements
- Machine Learning-based threat prediction  
- Real-time SMS/URL scanning  
- Backend integration (Node.js / Python)  
- Deployment with live API  

---

## 🙌 Contribution
Feel free to fork, improve, and contribute to this project.

---

## 📎 Conclusion
This project demonstrates end-to-end data analysis, combining:
- Data processing  
- Risk evaluation  
- Visualization  
- Insight generation  

It provides a complete cybersecurity analytics workflow.
