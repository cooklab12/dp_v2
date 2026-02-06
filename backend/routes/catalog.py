"""
Data Catalog routes
"""
from flask import Blueprint, jsonify, request
import json
import os

bp = Blueprint('catalog', __name__, url_prefix='/api/catalog')

# Get the data directory (parent of routes directory)
DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data')


@bp.route('/domains', methods=['GET'])
def get_domains():
    """Get all domains"""
    try:
        # Generate domains dynamically from tables
        with open(os.path.join(DATA_DIR, 'tables.json'), 'r') as f:
            tables = json.load(f)

        # Extract unique domains and count tables
        domains = {}
        for table in tables:
            domain = table.get('domain', 'Unknown')
            if domain not in domains:
                domains[domain] = {
                    'id': f"dom_{domain.lower().replace(' ', '_')}",
                    'name': domain,
                    'description': f"{domain} data",
                    'tableCount': 0
                }
            domains[domain]['tableCount'] += 1

        return jsonify(list(domains.values()))
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/tables', methods=['GET'])
def get_tables():
    """Get all tables, optionally filtered by domain"""
    domain = request.args.get('domain')

    try:
        with open(os.path.join(DATA_DIR, 'tables.json'), 'r') as f:
            tables = json.load(f)

        if domain:
            tables = [t for t in tables if t.get('domain') == domain]

        return jsonify(tables)
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/tables/<id>', methods=['GET'])
def get_table(id):
    """Get table by ID"""
    try:
        with open(os.path.join(DATA_DIR, 'tables.json'), 'r') as f:
            tables = json.load(f)

        table = next((t for t in tables if t.get('id') == id), None)

        if table:
            return jsonify(table)
        else:
            return jsonify({'error': 'Table not found'}), 404
    except FileNotFoundError:
        return jsonify({'error': 'Tables data not found'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/tables/<id>/sample', methods=['GET'])
def get_table_sample(id):
    """Get sample data for a table"""
    limit = request.args.get('limit', 5, type=int)

    try:
        with open(os.path.join(DATA_DIR, 'tables.json'), 'r') as f:
            tables = json.load(f)

        table = next((t for t in tables if t.get('id') == id), None)

        if not table:
            return jsonify({'error': 'Table not found'}), 404

        # Generate mock sample data based on columns
        columns = table.get('columns', [])
        sample_data = []

        for i in range(limit):
            row = {}
            for col in columns:
                col_name = col['name']
                data_type = col['dataType']

                # Generate sample values based on data type
                if 'INT' in data_type.upper():
                    row[col_name] = str(i + 1)
                elif 'VARCHAR' in data_type.upper() or 'TEXT' in data_type.upper():
                    row[col_name] = f"Sample {col_name} {i+1}"
                elif 'TIMESTAMP' in data_type.upper() or 'DATE' in data_type.upper():
                    row[col_name] = f"2024-01-{i+1:02d}T10:00:00Z"
                elif 'DECIMAL' in data_type.upper():
                    row[col_name] = f"{(i+1) * 10.50:.2f}"
                else:
                    row[col_name] = f"sample_value_{i+1}"

            sample_data.append(row)

        return jsonify(sample_data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500
