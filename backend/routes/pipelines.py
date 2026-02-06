"""
Pipeline Configuration routes
"""
from flask import Blueprint, jsonify
import json
import os

bp = Blueprint('pipelines', __name__, url_prefix='/api/pipelines')

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data')


@bp.route('', methods=['GET'])
def get_pipelines():
    """Get all pipelines matching frontend interface"""
    try:
        with open(os.path.join(DATA_DIR, 'pipelines.json'), 'r') as f:
            pipelines = json.load(f)

        # Transform to match frontend Pipeline interface
        transformed = []
        for p in pipelines:
            transformed.append({
                'id': p['id'],
                'name': p['name'],
                'description': p['description'],
                'source': p.get('sourceType', 'Unknown'),
                'target': p.get('targetType', 'Unknown'),
                'status': p['status'],
                'schedule': p['schedule'],
                'lastRun': p.get('lastRun'),
                'nextRun': '2024-02-06T02:00:00Z',
                'avgDuration': 45,
                'recordsProcessed': 150000,
                'successRate': 98.5,
                'createdBy': 'System',
                'createdDate': '2024-01-01T00:00:00Z',
                'domain': p.get('domain', 'General')
            })

        return jsonify(transformed)
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/<id>', methods=['GET'])
def get_pipeline(id):
    """Get specific pipeline by ID"""
    try:
        with open(os.path.join(DATA_DIR, 'pipelines.json'), 'r') as f:
            pipelines = json.load(f)

        pipeline = next((p for p in pipelines if p.get('id') == id), None)

        if pipeline:
            # Transform to match frontend Pipeline interface
            transformed = {
                'id': pipeline['id'],
                'name': pipeline['name'],
                'description': pipeline['description'],
                'source': pipeline.get('sourceType', 'Unknown'),
                'target': pipeline.get('targetType', 'Unknown'),
                'status': pipeline['status'],
                'schedule': pipeline['schedule'],
                'lastRun': pipeline.get('lastRun'),
                'nextRun': '2024-02-06T02:00:00Z',
                'avgDuration': 45,
                'recordsProcessed': 150000,
                'successRate': 98.5,
                'createdBy': 'System',
                'createdDate': '2024-01-01T00:00:00Z',
                'domain': pipeline.get('domain', 'General')
            }
            return jsonify(transformed)
        else:
            return jsonify({'error': 'Pipeline not found'}), 404
    except FileNotFoundError:
        return jsonify({'error': 'Pipelines data not found'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 500
