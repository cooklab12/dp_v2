"""
Quality Rules routes
"""
from flask import Blueprint, jsonify
import json
import os
from datetime import datetime, timedelta

bp = Blueprint('quality', __name__, url_prefix='/api/quality')

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data')


@bp.route('/rules', methods=['GET'])
def get_rules():
    """Get all quality rules"""
    try:
        with open(os.path.join(DATA_DIR, 'rules.json'), 'r') as f:
            rules = json.load(f)

        # Add missing fields expected by frontend
        for rule in rules:
            if 'totalRecords' not in rule:
                rule['totalRecords'] = 150000
            if 'failedRecords' not in rule:
                rule['failedRecords'] = int(150000 * (1 - rule.get('passRate', 95) / 100))
            if 'tags' not in rule:
                rule['tags'] = ['Data Quality']
            if 'domain' not in rule:
                rule['domain'] = 'Sales'
            if 'sqlDefinition' not in rule:
                rule['sqlDefinition'] = rule.get('condition', '')

        return jsonify(rules)
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/rules/status/<status>', methods=['GET'])
def get_rules_by_status(status):
    """Get rules filtered by status"""
    try:
        with open(os.path.join(DATA_DIR, 'rules.json'), 'r') as f:
            rules = json.load(f)

        filtered_rules = [r for r in rules if r.get('status', '').upper() == status.upper()]
        return jsonify(filtered_rules)
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/rules/<id>', methods=['GET'])
def get_rule(id):
    """Get specific rule by ID"""
    try:
        with open(os.path.join(DATA_DIR, 'rules.json'), 'r') as f:
            rules = json.load(f)

        rule = next((r for r in rules if r.get('id') == id), None)

        if rule:
            return jsonify(rule)
        else:
            return jsonify({'error': 'Rule not found'}), 404
    except FileNotFoundError:
        return jsonify({'error': 'Rules data not found'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/metrics', methods=['GET'])
def get_metrics():
    """Get quality metrics"""
    # Return mock metrics matching frontend TypeScript interface
    metrics = {
        'totalRules': 45,
        'activeRules': 38,
        'draftRules': 5,
        'pendingReview': 3,
        'criticalSeverity': 5,
        'highSeverity': 18,
        'mediumSeverity': 20,
        'lowSeverity': 7,
        'avgPassRate': 94.5,
        'totalExecutions': 1250,
        'failedExecutions': 68,
        'rulesByType': {
            'NOT_NULL': 12,
            'UNIQUE': 8,
            'RANGE': 15,
            'PATTERN': 6,
            'CUSTOM_SQL': 4
        },
        'executionTrend': [
            {'date': '2024-01-01', 'passed': 1150, 'failed': 45},
            {'date': '2024-01-08', 'passed': 1180, 'failed': 52},
            {'date': '2024-01-15', 'passed': 1200, 'failed': 48},
            {'date': '2024-01-22', 'passed': 1195, 'failed': 55},
            {'date': '2024-01-29', 'passed': 1182, 'failed': 68}
        ]
    }
    return jsonify(metrics)


@bp.route('/rules/<id>/history', methods=['GET'])
def get_rule_history(id):
    """Get execution history for a specific rule"""
    # Generate mock execution history
    history = []
    base_date = datetime.now()

    for i in range(10):
        execution_date = base_date - timedelta(days=i)
        history.append({
            'executionId': f"exec_{id}_{i}",
            'ruleId': id,
            'timestamp': execution_date.isoformat(),
            'status': 'PASSED' if i % 4 != 0 else 'FAILED',
            'recordsChecked': 150000,
            'recordsFailed': 0 if i % 4 != 0 else 2340,
            'passRate': 100.0 if i % 4 != 0 else 98.44,
            'executionTime': 2.1 + (i * 0.1),
            'executedBy': 'system'
        })

    return jsonify(history)
