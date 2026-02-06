#!/bin/bash
# Production startup script for Data Portal Enterprise
# This uses Gunicorn instead of Flask dev server

echo "============================================================"
echo "Data Portal Enterprise - Production Mode"
echo "============================================================"
echo "Starting with Gunicorn WSGI server..."
echo ""

# Check if gunicorn is installed
if ! command -v gunicorn &> /dev/null; then
    echo "Error: gunicorn is not installed."
    echo "Run: pip install -r requirements.txt"
    exit 1
fi

# Activate virtual environment if it exists
if [ -d "venv" ]; then
    echo "Activating virtual environment..."
    source venv/bin/activate
fi

# Create log directory if it doesn't exist
mkdir -p /tmp/gunicorn

# Start Gunicorn
echo "Starting Gunicorn on port 8000..."
echo "API will be available at: http://localhost:8000/api"
echo "============================================================"

gunicorn --config gunicorn_config.py app:app
