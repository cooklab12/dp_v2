# Multi-stage build for Data Portal Enterprise
# Stage 1: Build React frontend
FROM node:18-alpine AS frontend-builder

WORKDIR /frontend

# Copy package files
COPY frontend/package*.json ./

# Install dependencies
RUN npm ci

# Copy frontend source
COPY frontend/ ./

# Build production frontend
RUN npm run build

# Stage 2: Flask backend with Python and Gunicorn
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Copy backend files
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY backend/ .

# Copy React build from frontend-builder stage
COPY --from=frontend-builder /frontend/dist ./static/

# Copy OpenAPI spec to static
RUN cp openapi.json static/

# Create data directory and log directories
RUN mkdir -p data /var/log/gunicorn

# Create non-root user
RUN useradd -m -u 1000 appuser && \
    chown -R appuser:appuser /app /var/log/gunicorn
USER appuser

# Expose port for Gunicorn (not Flask dev server)
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/api/health')"

# Run with Gunicorn in production mode (no Flask dev server warning)
CMD ["gunicorn", "--config", "gunicorn_config.py", "app:app"]
