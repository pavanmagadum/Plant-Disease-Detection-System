from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import json
import os
from model import ai_engine

app = FastAPI(title="Advanced Plant Disease Diagnostics Platform")

# CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load treatment plans from database
try:
    with open('treatments.json', 'r') as f:
        TREATMENT_DB = json.load(f)
except Exception as e:
    TREATMENT_DB = {}
    print(f"ERROR: Could not load treatments.json: {e}")

@app.post("/predict")
async def predict(image: UploadFile = File(...)):
    # 1. Validation for valid image extension
    allowed_ext = ['png', 'jpg', 'jpeg', 'webp']
    ext = image.filename.split('.')[-1].lower()
    if ext not in allowed_ext:
        raise HTTPException(status_code=400, detail="Invalid image file format.")

    try:
        # Read file as bytes
        image_bytes = await image.read()
        
        # 2. RUN AI ENGINE
        prediction_result = ai_engine.predict(image_bytes)

        # 3. Handle OOD detection (Out of Distribution)
        if "error" in prediction_result:
             raise HTTPException(status_code=422, detail=prediction_result["error"])

        # 4. Integrate 3-part treatments
        raw_label = prediction_result.get("raw_label")
        disease_key = prediction_result.get("disease", "").replace(" ", "_")
        
        # Try finding by raw_label first, then by disease name
        treatment_info = TREATMENT_DB.get(raw_label) or TREATMENT_DB.get(disease_key)
        
        if not treatment_info:
            treatment_info = {
                "plant": prediction_result.get("plant", "Unknown"),
                "disease": prediction_result.get("disease", "Unknown"),
                "organic": "Manual removal of infected pests and debris.",
                "chemical": "Consult local agricultural services.",
                "prevention": "Maintain proper sanitation and rotation."
            }

        return {
            "status": "success",
            "data": {
                "plant": prediction_result["plant"],
                "disease": prediction_result["disease"],
                "confidence": prediction_result["confidence"],
                "location": prediction_result.get("location"),
                "treatments": {
                    "organic": treatment_info.get("organic"),
                    "chemical": treatment_info.get("chemical"),
                    "prevention": treatment_info.get("prevention")
                }
            }
        }
        
    except HTTPException:
        # Re-raise FastAPI HTTP exceptions to preserve status codes
        raise
    except Exception as e:
        print(f"SERVER ERROR: {type(e).__name__}: {e}")
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@app.get("/health")
def health_check():
    return {"status": "Platform is Running!"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
