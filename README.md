# FitSense 🏋️‍♂️🤖

> Gym Member Experience Classification System using K-Nearest Neighbors Algorithm.

**FitSense** is a full-stack Machine Learning application developed by Krish Prajapati. It takes physiological data (BMI, BPM, Age) alongside workout performance parameters (Session Duration, Calories Burned) to accurately classify a member's gym experience level (Beginner, Intermediate, Advanced).

## Tech Stack
- **Frontend**: Next.js (React), CSS3 (Glassmorphism UI), Recharts (Dynamic Visualizations), Lucide React (Icons).
- **Backend API**: FastAPI (Python), Uvicorn.
- **Machine Learning**: Scikit-Learn (K-Nearest Neighbors architecture), Pandas, Numpy.

## Features
- 📊 **Real-time Evaluation Metrics**: Interactive Confusion matrix, Cross-Validation charts, and Algorithm Benchmarks tracking the Model's efficiency live.
- 🌓 **Dynamic Theming**: Fluidly swaps between a stealthy dark mode and a crisp high-contrast light mode while retaining the frosted gymnasium aesthetic.
- ⚡ **Interactive Prediction Engine**: Test the API manually and predict performance tiers via a validated 13-feature interactive submission form.

---

## Running Locally

Because FitSense is a full-stack Monorepo, it requires running both the Python server (for ML execution) and the Node.js server (for the visual dashboard) simultaneously.

### 1. Start the Machine Learning Backend
Open a terminal in the root directory:
```bash
# Install required ML dependencies
pip install -r requirements.txt

# Boot the FastAPI Server
python api.py
```
*The API will go live on `http://localhost:8000/predict`.*

### 2. Start the Frontend Dashboard
Open a **second** terminal in the root directory:
```bash
# Install frontend packages
npm install

# Start the Next.js development server
npm run dev
```
*The dashboard will go live on `http://localhost:3000`.*

---

## Deployment Configuration 🚀

FitSense supports a dual-deployment setup to maximize performance across different ecosystems:

1. **Backend via Render**: Deploy the single GitHub repository as a "Web Service" pointing the startup command directly to `uvicorn api:app --host 0.0.0.0 --port $PORT`. 
2. **Frontend via Vercel**: Deploy the identical GitHub repository natively. During deployment, assign the Environment Variable `NEXT_PUBLIC_API_URL` to the live Render URL.

---
**FITSENSE ENGINE © 2026**  
*Built by Krish Prajapati | BTech(Hons) CSE-AIML | GenAI-A | KU2507U0313*
