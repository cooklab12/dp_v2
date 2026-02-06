"""
Data Enterprise Portal V2 - Flask Backend
Serves React frontend and provides REST APIs with mock data
"""
from flask import Flask, jsonify, send_from_directory, request
from flask_swagger_ui import get_swaggerui_blueprint
from flask_cors import CORS
import os
from config import Config

# Initialize Flask app
app = Flask(__name__, static_folder='static')
app.config.from_object(Config)

# Enable CORS
CORS(app, resources={r"/api/*": {"origins": Config.CORS_ORIGINS}})

# Import and register all route blueprints
# Note: These will be implemented in the route modules
from routes import (
    search, catalog, profiling, marketplace, lineage,
    quality, operations, pipelines, wiki, access,
    legacy, dashboard
)

# Register blueprints
app.register_blueprint(search.bp)
app.register_blueprint(catalog.bp)
app.register_blueprint(profiling.bp)
app.register_blueprint(marketplace.bp)
app.register_blueprint(lineage.bp)
app.register_blueprint(quality.bp)
app.register_blueprint(operations.bp)
app.register_blueprint(pipelines.bp)
app.register_blueprint(wiki.bp)
app.register_blueprint(access.bp)
app.register_blueprint(legacy.bp)
app.register_blueprint(dashboard.bp)

# Swagger UI setup
SWAGGER_URL = '/api-docs'
API_URL = '/api/openapi.json'

swaggerui_blueprint = get_swaggerui_blueprint(
    SWAGGER_URL,
    API_URL,
    config={
        'app_name': "Data Enterprise Portal API",
        'spec': '/api/openapi.json'
    }
)
app.register_blueprint(swaggerui_blueprint, url_prefix=SWAGGER_URL)

# Health check endpoint
@app.route('/api/health')
def health():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "service": "Flask Backend",
        "version": "2.0.0"
    })

# Serve OpenAPI specification
@app.route('/api/openapi.json')
def openapi_spec():
    """Serve OpenAPI specification"""
    try:
        return send_from_directory(app.static_folder, 'openapi.json')
    except FileNotFoundError:
        return jsonify({"error": "OpenAPI spec not found"}), 404

# Serve React app (SPA fallback)
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_react(path):
    """
    Serve React application
    Falls back to index.html for SPA routing
    """
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    print("=" * 60)
    print("Data Enterprise Portal V2 - Flask Backend")
    print("=" * 60)
    print(f"Server running on: http://{Config.HOST}:{Config.PORT}")
    print(f"API endpoints: http://localhost:{Config.PORT}/api/*")
    print(f"Swagger UI: http://localhost:{Config.PORT}/api-docs")
    print(f"React app: http://localhost:{Config.PORT}/")
    print("=" * 60)
    app.run(host=Config.HOST, port=Config.PORT, debug=Config.DEBUG)
