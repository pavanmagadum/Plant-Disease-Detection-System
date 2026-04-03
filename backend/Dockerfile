# 1. Base Image: Use Python 3.10 Slim
FROM python:3.10-slim

# 2. Environment Variables: Disable buffering and bytecode
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# 3. Work Directory: All operations here
WORKDIR /app

# 4. System dependencies: For some image processing
RUN apt-get update && apt-get install -y --no-install-recommends \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# 5. Install Dependencies: Before copying code for layer caching
COPY requirements.txt .
RUN pip install --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# 6. Copy Code: Copy remaining backend source
COPY . .

# 7. Expose Port: FastAPI default (8000)
EXPOSE 8000

# 8. Start Server: Using Uvicorn for production
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
