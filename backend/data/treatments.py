# PlantVille Labels Mapping and Treatment Suggestions
# Format: { "Label": { "plant": "...", "disease": "...", "treatment": "..." } }

DISEASE_DATA = {
    "Apple___Apple_scab": {
        "plant": "Apple",
        "disease": "Apple Scab",
        "treatment": "Prune infected branches. Apply copper-based or sulfur-based fungicides in the spring."
    },
    "Apple___Black_rot": {
        "plant": "Apple",
        "disease": "Black Rot",
        "treatment": "Remove all cankers and dead wood. Use lime-sulfur spray during dormancy."
    },
    "Apple___Cedar_apple_rust": {
        "plant": "Apple",
        "disease": "Cedar Apple Rust",
        "treatment": "Remove cedar galls from nearby trees. Treat with fungicides like myclobutanil."
    },
    "Apple___healthy": {
        "plant": "Apple",
        "disease": "Healthy",
        "treatment": "No treatment needed. Continue regular watering and sunlight."
    },
    "Cherry___Powdery_mildew": {
        "plant": "Cherry",
        "disease": "Powdery Mildew",
        "treatment": "Increase air circulation. Apply sulfur-based sprays or potassium bicarbonate."
    },
    "Cherry___healthy": {
        "plant": "Cherry",
        "disease": "Healthy",
        "treatment": "Perfectly healthy cherry leaf."
    },
    "Corn___Cercospora_leaf_spot_Gray_leaf_spot": {
        "plant": "Corn",
        "disease": "Gray Leaf Spot",
        "treatment": "Use disease-resistant hybrids and practice crop rotation."
    },
    "Corn___Common_rust": {
        "plant": "Corn",
        "disease": "Common Rust",
        "treatment": "Apply fungicides if rust appears early or is severe."
    },
    "Corn___Northern_Leaf_Blight": {
        "plant": "Corn",
        "disease": "Northern Leaf Blight",
        "treatment": "Rotate crops and use resistant varieties. Apply foliar fungicides if necessary."
    },
    "Corn___healthy": {
        "plant": "Corn",
        "disease": "Healthy",
        "treatment": "Keep up the good work!"
    },
    "Grape___Black_rot": {
        "plant": "Grape",
        "disease": "Black Rot",
        "treatment": "Ensure good air circulation. Remove infected clusters. Use fungicides like Captan."
    },
    "Grape___Esca_(Black_Measles)": {
        "plant": "Grape",
        "disease": "Black Measles (Esca)",
        "treatment": "Prune during dry weather to prevent infection of fresh cuts."
    },
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)": {
        "plant": "Grape",
        "disease": "Leaf Blight",
        "treatment": "Apply fungicides containing mancozeb or copper-oxychloride."
    },
    "Grape___healthy": {
        "plant": "Grape",
        "disease": "Healthy",
        "treatment": "Vines are strong and healthy."
    },
    "Peach___Bacterial_spot": {
        "plant": "Peach",
        "disease": "Bacterial Spot",
        "treatment": "Plant resistant varieties. Apply copper sprays during late dormancy."
    },
    "Peach___healthy": {
        "plant": "Peach",
        "disease": "Healthy",
        "treatment": "Your peaches are safe!"
    },
    "Pepper_bell___Bacterial_spot": {
        "plant": "Bell Pepper",
        "disease": "Bacterial Spot",
        "treatment": "Remove and destroy infected plants. Use clean, certified seed."
    },
    "Pepper_bell___healthy": {
        "plant": "Bell Pepper",
        "disease": "Healthy",
        "treatment": "Healthy peppers ahead!"
    },
    "Potato___Early_blight": {
        "plant": "Potato",
        "disease": "Early Blight",
        "treatment": "Rotate crops. Avoid overhead irrigation. Use resistant varieties."
    },
    "Potato___Late_blight": {
        "plant": "Potato",
        "disease": "Late Blight",
        "treatment": "Use certified seed tubers. Apply fungicides like metalaxyl or copper."
    },
    "Potato___healthy": {
        "plant": "Potato",
        "disease": "Healthy",
        "treatment": "Strong tuber growth."
    },
    "Strawberry___Leaf_scorch": {
        "plant": "Strawberry",
        "disease": "Leaf Scorch",
        "treatment": "Keep leaves dry. Space plants properly. Fungicides can control severe outbreaks."
    },
    "Strawberry___healthy": {
        "plant": "Strawberry",
        "disease": "Healthy",
        "treatment": "Sweet and healthy strawberries."
    },
    "Tomato___Bacterial_spot": {
        "plant": "Tomato",
        "disease": "Bacterial Spot",
        "treatment": "Use copper-based bactericides early in the season."
    },
    "Tomato___Early_blight": {
        "plant": "Tomato",
        "disease": "Early Blight",
        "treatment": "Remove infected lower leaves. Treat with chlorothalonil or copper soap."
    },
    "Tomato___Late_blight": {
        "plant": "Tomato",
        "disease": "Late Blight",
        "treatment": "Apply fungicides containing chlorothalonil or copper immediately."
    },
    "Tomato___Leaf_Mold": {
        "plant": "Tomato",
        "disease": "Leaf Mold",
        "treatment": "Improve air circulation. Keep humidity below 85%."
    },
    "Tomato___Septoria_leaf_spot": {
        "plant": "Tomato",
        "disease": "Septoria Leaf Spot",
        "treatment": "Avoid overhead watering. Apply fungicides at the first sign of symptoms."
    },
    "Tomato___Spider_mites_Two-spotted_spider_mite": {
        "plant": "Tomato",
        "disease": "Two-spotted Spider Mite",
        "treatment": "Use insecticidal soap or neem oil on the underside of leaves."
    },
    "Tomato___Target_Spot": {
        "plant": "Tomato",
        "disease": "Target Spot",
        "treatment": "Provide adequate spacing. Use protectant fungicides like azoxystrobin."
    },
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus": {
        "plant": "Tomato",
        "disease": "Yellow Leaf Curl Virus",
        "treatment": "Control whiteflies with insecticides or physical bariers."
    },
    "Tomato___Tomato_mosaic_virus": {
        "plant": "Tomato",
        "disease": "Tomato Mosaic Virus",
        "treatment": "Remove infected plants. Wash hands and tools frequently while working."
    },
    "Tomato___healthy": {
        "plant": "Tomato",
        "disease": "Healthy",
        "treatment": "Delicious tomatoes on the way!"
    }
}

# Ordered class names for a typical PlantVillage model
CLASS_NAMES = list(DISEASE_DATA.keys())
