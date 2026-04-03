from PIL import Image
import numpy as np
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
import io

def preprocess_image(image_bytes, target_size=(224, 224)):
    """
    Preprocess image for MobileNetV2 CNN Model.
    :param image_bytes: Input image as bytes
    :param target_size: (width, height)
    :return: Processed numpy array for model input
    """
    # Open image as RGB
    img = Image.open(io.BytesIO(image_bytes)).convert('RGB')
    # Resize keeping aspect ratio maybe? No, let's stick to standard Resize
    img = img.resize(target_size)
    # Convert image into a numpy array
    img_array = np.array(img)
    # Add an empty batch dimension
    img_array = np.expand_dims(img_array, axis=0)
    # Scale pixels using MobileNet-specific logic (-1 to 1)
    return preprocess_input(img_array)

def allowed_file(filename, allowed_extensions):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in allowed_extensions
