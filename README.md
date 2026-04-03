# 🌿 Plant Disease Detection Web App

A production-ready end-to-end web application that uses Deep Learning (CNN) to detect plant diseases from leaf images.

## 🚀 Features
- **AI-Powered Diagnostics**: Detects 30+ plant-disease pairs using MobileNetV2.
- **Modern UI**: Clean, responsive, and professional interface built with React & Tailwind CSS.
- **Instant Results**: Sub-second inference with confidence scores and treatments.
- **Clean Architecture**: Modular backend (Flask) following software engineering best practices.

---

## 🏗️ Technical Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion, Axios.
- **Backend**: Flask, TensorFlow/Keras, NumPy, Pillow.
- **ML Engine**: CNN Transfer Learning (MobileNetV2).

---

## 📂 Project Structure
```text
plant-disease-app/
├── backend/
│   ├── app.py              # Entry point
│   ├── config/             # App configuration
│   ├── routes/             # API routes (predict)
│   ├── services/           # Inference logic (model_service.py)
│   ├── utils/              # Preprocessing (image_utils.py)
│   ├── data/               # Disease & Treatment dictionary
│   └── model/              # Model weights (.h5)
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Main UI
│   │   ├── index.css       # Styling
│   └── vite.config.js      # Build config
└── README.md
```

---

## 🛠️ Getting Started

### 1. Backend Setup
```bash
cd backend
# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server (default: 5001)
python app.py
```

### 2. Frontend Setup
```bash
cd frontend
# Install dependencies
npm install

# Run development server (default: 3001)
npm run dev
```

---

## 🚀 Deployment Guide

### 📂 Frontend (Vercel)
1. Initialize git in your project.
2. Push to GitHub.
3. Login to [Vercel](https://vercel.com).
4. Import the repository.
5. Set **Root Directory** to `frontend`.
6. Add Environment Variable: `VITE_API_URL` pointing to your backend URL.

### 🌐 Backend (Render / Railway)
1. Login to [Render](https://render.com).
2. Create a new **Web Service**.
3. Point to your repository.
4. Set **Root Directory** to `backend`.
5. Set **Build Command**: `pip install -r requirements.txt`.
6. Set **Start Command**: `gunicorn app:app`.

---

## 🧠 Model Architecture & Logic
The system uses **MobileNetV2**, an efficient CNN optimized for mobile and edge devices. 
1. **Preprocessing**: Images are resized to `224x224`, converted to RGB, and normalized using MobileNet's specific scaling (-1 to 1).
2. **Inference**: The model classifies the leaf into one of the 38 classes (PlantVillage dataset format).
3. **Recovery**: If a pre-trained `.h5` model is missing, the backend automatically initializes an ImageNet-weighted MobileNetV2 architecture for demonstration purposes.

---

## 🎨 UI/UX Design Decisions
- **Glassmorphism**: Used subtle blur effects for high-end feel.
- **Micro-animations**: Implemented scale-ins and slide-outs using `framer-motion` for smoother UX.
- **Mobile First**: All components are built using Flexbox/Grid to ensure perfect scaling on smartphones.
