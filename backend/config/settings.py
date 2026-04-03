import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    # Use standard path for the model weights
    MODEL_PATH = os.path.join(os.getcwd(), 'backend', 'model', 'plant_disease_model.h5')
    UPLOAD_FOLDER = os.path.join(os.getcwd(), 'backend', 'uploads')
    # Allowed image size: 16 MB
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'webp', 'bmp', 'svg', 'gif', 'tiff', 'heic', 'heif'}
    # Port for the Flask server
    PORT = int(os.environ.get('PORT', 5001))
    DEBUG = os.environ.get('DEBUG', 'True') == 'True'
