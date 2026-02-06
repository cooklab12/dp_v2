#!/bin/bash
set -e

echo "=== Building Data Enterprise Portal V2 ==="

echo "Step 1: Building React frontend..."
cd frontend
npm run build
cd ..

echo "Step 2: Copying build to Flask static folder..."
rm -rf backend/static/*
cp -r frontend/dist/* backend/static/

echo "Step 3: Copying OpenAPI spec..."
cp backend/openapi.json backend/static/

echo "=== Build Complete! ==="
echo "Start Flask server: cd backend && python3 app.py"
echo "Open: http://localhost:5000"
echo "Swagger UI: http://localhost:5000/api-docs"
