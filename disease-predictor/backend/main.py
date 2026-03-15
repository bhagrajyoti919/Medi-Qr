from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from disease_data import disease_data
import uuid
from datetime import datetime

app = FastAPI()

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Disease Predictor Section ---

class Symptoms(BaseModel):
    symptoms: list[str]

@app.post("/predict")
def predict_disease(data: Symptoms):
    user_symptoms = data.symptoms
    scores = []
    for disease, symptoms in disease_data.items():
        matched = len(set(user_symptoms) & set(symptoms))
        score = matched / len(symptoms)
        scores.append({
            "disease": disease,
            "probability": round(score * 100, 2)
        })
    scores = sorted(scores, key=lambda x: x["probability"], reverse=True)
    return {"top_diseases": scores[:3]}

# --- MediQR Backend Section ---

# Mock Database
mock_profiles = {
    "test-token": {
        "id": "user-123",
        "name": "John Doe",
        "age": 30,
        "gender": "Male"
    }
}

mock_reports = {
    "user-123": [
        {
            "id": "report-1",
            "profileId": "user-123",
            "title": "Blood Test",
            "notes": "All levels normal.",
            "fileUrl": "https://via.placeholder.com/400",
            "createdAt": datetime.now().isoformat()
        }
    ]
}

class ProfileUpdate(BaseModel):
    fullName: str | None = None
    patientId: str | None = None
    age: str | None = None
    gender: str | None = None
    bloodGroup: str | None = None
    email: str | None = None
    phone: str | None = None
    address: str | None = None
    emergencyContact: str | None = None
    medicalConditions: str | None = None
    allergies: str | None = None

@app.get("/qr/{token}")
async def get_profile_by_qr(token: str):
    if token not in mock_profiles:
        # For demo purposes, let's create a profile if it doesn't exist
        mock_profiles[token] = {
            "id": str(uuid.uuid4()),
            "fullName": "New User",
            "patientId": "#" + str(uuid.uuid4())[:8],
            "age": "25",
            "gender": "Unknown",
            "bloodGroup": "O+",
            "email": "",
            "phone": "",
            "address": "",
            "emergencyContact": "",
            "medicalConditions": "",
            "allergies": ""
        }
    
    profile = mock_profiles[token]
    reports = mock_reports.get(profile["id"], [])
    return {"profile": profile, "reports": reports}

@app.put("/profiles/{profile_id}")
async def update_profile(profile_id: str, data: ProfileUpdate):
    for token, profile in mock_profiles.items():
        if profile["id"] == profile_id:
            # Update all provided fields
            update_data = data.dict(exclude_unset=True)
            for key, value in update_data.items():
                profile[key] = value
            return profile
    
    # Check if it's the guest user
    if profile_id == "guest-user":
        # Handle guest user update if needed, or just return the data
        return data.dict()

    raise HTTPException(status_code=404, detail="Profile not found")

class ReportCreate(BaseModel):
    profileId: str
    fileName: str

@app.post("/reports")
async def create_report(data: ReportCreate):
    new_report = {
        "id": str(uuid.uuid4()),
        "profileId": data.profileId,
        "title": "New Report",
        "notes": "Uploaded via app.",
        "fileUrl": "https://via.placeholder.com/400",
        "createdAt": datetime.now().isoformat()
    }
    
    if data.profileId not in mock_reports:
        mock_reports[data.profileId] = []
    
    mock_reports[data.profileId].insert(0, new_report)
    
    return {
        "uploadUrl": "http://example.com/upload", # Mock upload URL
        "report": new_report
    }

@app.post("/reports/{report_id}/confirm")
async def confirm_report(report_id: str):
    return {"status": "confirmed"}
