from fastapi import FastAPI, HTTPException
import fastapi
from fastapi.middleware.cors import CORSMiddleware
import joblib
import numpy as np
import pandas as pd
import os

import uvicorn

base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
model_path = os.path.join(base_dir, 'models', 'New_York_recommender_system.pkl')

app = FastAPI(title="Recommend Housing API - Võ Hoàng Tuấn")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model 
bundle = joblib.load(model_path)
model = bundle['model']
features = bundle['features']
df_data = bundle['data']

@app.get("/")
def read_root():
    return {"message": "API đang chạy..."}

@app.get("/recommend/{house_id}")
def get_recommendation(house_id: int, k: int = 5):
    try:
      
        if house_id < 0 or house_id >= len(df_data):
            raise HTTPException(status_code=404, detail="ID bất động sản không tồn tại trong hệ thống")

        query_vector = features[house_id].reshape(1, -1)
        
        distances, indices = model.kneighbors(query_vector, n_neighbors=k+1)
        
        recs = df_data.iloc[indices[0][1:]].copy()
        recs = recs.fillna("Unknown") 

     
        results = recs.to_dict(orient='records')
        for i, res in enumerate(results):
            res['similarity_score'] = round((1 - distances[0][i+1]) * 100, 2)
            
        return {
            "status": "success",
            "house_id": house_id,
            "recommendations": results
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)