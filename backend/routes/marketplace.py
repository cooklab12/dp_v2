"""
API Marketplace routes
"""
from flask import Blueprint, jsonify
import json
import os

bp = Blueprint('marketplace', __name__, url_prefix='/api/marketplace')

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data')


@bp.route('/apis', methods=['GET'])
def get_apis():
    """Get all marketplace APIs"""
    try:
        with open(os.path.join(DATA_DIR, 'apis.json'), 'r') as f:
            apis = json.load(f)
        return jsonify(apis)
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/domains', methods=['GET'])
def get_domains():
    """Get all unique domains from APIs"""
    try:
        with open(os.path.join(DATA_DIR, 'apis.json'), 'r') as f:
            apis = json.load(f)

        domains = set()
        for api in apis:
            domain = api.get('domain')
            if domain:
                domains.add(domain)

        return jsonify(sorted(list(domains)))
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/apis/<id>', methods=['GET'])
def get_api(id):
    """Get specific API by ID"""
    try:
        with open(os.path.join(DATA_DIR, 'apis.json'), 'r') as f:
            apis = json.load(f)

        api = next((a for a in apis if a.get('id') == id), None)

        if api:
            return jsonify(api)
        else:
            return jsonify({'error': 'API not found'}), 404
    except FileNotFoundError:
        return jsonify({'error': 'APIs data not found'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 500
