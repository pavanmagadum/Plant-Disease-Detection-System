from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
import os
import logging

from config.settings import Config
from services.model_service import model_service
from utils.image_utils import preprocess_image, allowed_file

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

predict_bp = Blueprint('predict', __name__)

@predict_bp.route('/predict', methods=['POST'])
def predict():
    """Main endpoint to handle image uploads and return plant disease predictions."""
    # Validate the file input
    if 'image' not in request.files:
        logger.warning("No image part in the request.")
        return jsonify({"error": "No image part"}), 400
    
    file = request.files['image']
    
    if file.filename == '':
        logger.warning("No image selected for uploading.")
        return jsonify({"error": "No image selected"}), 400
    
    # Check if the file is an allowed image type
    if file and allowed_file(file.filename, Config.ALLOWED_EXTENSIONS):
        try:
            # Read image as bytes
            image_bytes = file.read()
            
            # Preprocess for CNN
            processed_data = preprocess_image(image_bytes)
            
            # Predict plant disease
            result = model_service.predict(processed_data)
            
            logger.info(f"Successful prediction: {result['plant']} - {result['disease']}")
            
            return jsonify({
                "status": "success",
                "data": result
            })
            
        except Exception as e:
            logger.error(f"Error during prediction: {str(e)}")
            return jsonify({"error": "Failed to process image", "details": str(e)}), 500
    else:
        logger.warning(f"Invalid file type: {file.filename}")
        return jsonify({"error": "Unsupported image format. Allowed: PNG, JPG, JPEG, WebP, BMP, SVG, TIFF, etc."}), 400
