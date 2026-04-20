from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.neighbors import KNeighborsClassifier
from contextlib import asynccontextmanager
import uvicorn

app = FastAPI(title="Gym Member Experience Prediction API")

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for model and scaler
model = None
scaler = None
gender_le = LabelEncoder()
workout_le = LabelEncoder()

class GymMemberData(BaseModel):
    Age: int
    Gender: str  # 'Male' or 'Female'
    Weight: float  # Weight (kg)
    Height: float  # Height (m)
    Max_BPM: int
    Avg_BPM: int
    Resting_BPM: int
    Session_Duration: float  # Session_Duration (hours)
    Calories_Burned: float
    Workout_Type: str  # 'Cardio', 'HIIT', 'Strength', 'Yoga'
    Fat_Percentage: float
    Water_Intake: float  # Water_Intake (liters)
    Workout_Frequency: int  # Workout_Frequency (days/week)
    BMI: float

@asynccontextmanager
async def lifespan(app: FastAPI):
    global model, scaler, gender_le, workout_le
    
    # Load and train model on startup
    try:
        df = pd.read_csv('gym_members_exercise_tracking.csv')
        df_model = df.copy()
        
        # Fit encoders
        gender_le.fit(['Female', 'Male'])
        workout_le.fit(['Cardio', 'HIIT', 'Strength', 'Yoga'])
        
        # Transform categorical
        df_model['Gender'] = gender_le.transform(df_model['Gender'])
        df_model['Workout_Type'] = workout_le.transform(df_model['Workout_Type'])
        
        # Define X and y based on the specific column order in CSV
        # Age,Gender,Weight (kg),Height (m),Max_BPM,Avg_BPM,Resting_BPM,Session_Duration (hours),
        # Calories_Burned,Workout_Type,Fat_Percentage,Water_Intake (liters),Workout_Frequency (days/week),BMI
        
        feature_cols = [
            'Age', 'Gender', 'Weight (kg)', 'Height (m)', 'Max_BPM', 'Avg_BPM', 
            'Resting_BPM', 'Session_Duration (hours)', 'Calories_Burned', 
            'Workout_Type', 'Fat_Percentage', 'Water_Intake (liters)', 
            'Workout_Frequency (days/week)', 'BMI'
        ]
        
        X = df_model[feature_cols]
        y = df_model['Experience_Level']
        
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        
        model = KNeighborsClassifier(n_neighbors=3)
        model.fit(X_scaled, y)
        
        print("Model trained successfully on startup.")
    except Exception as e:
        print(f"Error during startup training: {e}")
    
    yield

app.router.lifespan_context = lifespan

@app.post("/predict")
async def predict(data: GymMemberData):
    if model is None or scaler is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    try:
        # Encode categorical inputs
        gender_enc = gender_le.transform([data.Gender])[0]
        workout_enc = workout_le.transform([data.Workout_Type])[0]
        
        # Prepare feature vector in EXACT same order as training
        features = np.array([[
            data.Age,
            gender_enc,
            data.Weight,
            data.Height,
            data.Max_BPM,
            data.Avg_BPM,
            data.Resting_BPM,
            data.Session_Duration,
            data.Calories_Burned,
            workout_enc,
            data.Fat_Percentage,
            data.Water_Intake,
            data.Workout_Frequency,
            data.BMI
        ]])
        
        # Scale and predict
        features_scaled = scaler.transform(features)
        prediction = model.predict(features_scaled)[0]
        
        # Map prediction to label
        # 1: Beginner, 2: Intermediate, 3: Advanced
        labels = {1: "Beginner", 2: "Intermediate", 3: "Advanced"}
        result = labels.get(int(prediction), "Unknown")
        
        return {
            "prediction": int(prediction),
            "label": result
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=f"Invalid input values: {e}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health():
    return {"status": "healthy", "model_loaded": model is not None}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
