"""
Data Profiling routes
"""
from flask import Blueprint, jsonify
import json
import os

bp = Blueprint('profiling', __name__, url_prefix='/api/profiling')

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data')


@bp.route('/reports', methods=['GET'])
def get_reports():
    """Get all profiling reports"""
    # Generate mock reports matching frontend interface
    reports = [
        {
            'tableId': 'tbl_001',
            'tableName': 'customer_master',
            'domain': 'Sales',
            'profiledAt': '2024-02-04T09:00:00Z',
            'rowCount': 150000,
            'columnCount': 12,
            'nullCount': 3250,
            'duplicateCount': 5,
            'completenessScore': 97.8,
            'columnStatistics': [],
            'qualityIssues': [],
            'correlations': []
        },
        {
            'tableId': 'tbl_002',
            'tableName': 'orders',
            'domain': 'Sales',
            'profiledAt': '2024-02-03T14:30:00Z',
            'rowCount': 500000,
            'columnCount': 15,
            'nullCount': 1200,
            'duplicateCount': 0,
            'completenessScore': 99.8,
            'columnStatistics': [],
            'qualityIssues': [],
            'correlations': []
        }
    ]
    return jsonify(reports)


@bp.route('/tables/<tableId>/report', methods=['GET'])
def get_table_report(tableId):
    """Get profiling report for a specific table"""
    # Generate mock detailed report matching frontend interface
    report = {
        'tableId': tableId,
        'tableName': 'customer_master',
        'domain': 'Sales',
        'profiledAt': '2024-02-04T09:00:00Z',
        'rowCount': 150000,
        'columnCount': 12,
        'nullCount': 3250,
        'duplicateCount': 5,
        'completenessScore': 97.8,
        'columnStatistics': [
            {
                'name': 'customer_id',
                'dataType': 'INTEGER',
                'nullCount': 0,
                'nullPercentage': 0.0,
                'uniqueCount': 150000,
                'minValue': 1,
                'maxValue': 150000,
                'meanValue': 75000.5,
                'medianValue': 75000,
                'stdDevValue': 43301.0
            },
            {
                'name': 'age',
                'dataType': 'INTEGER',
                'nullCount': 120,
                'nullPercentage': 0.08,
                'uniqueCount': 78,
                'minValue': 18,
                'maxValue': 95,
                'meanValue': 42.5,
                'medianValue': 41,
                'stdDevValue': 15.3,
                'distribution': [
                    {'value': '18-30', 'count': 35000, 'percentage': 23.3},
                    {'value': '31-45', 'count': 55000, 'percentage': 36.7},
                    {'value': '46-60', 'count': 45000, 'percentage': 30.0},
                    {'value': '61+', 'count': 15000, 'percentage': 10.0}
                ]
            },
            {
                'name': 'email',
                'dataType': 'VARCHAR(255)',
                'nullCount': 50,
                'nullPercentage': 0.03,
                'uniqueCount': 149850,
                'avgLength': 28.5,
                'minLength': 15,
                'maxLength': 45,
                'topValues': [
                    {'value': 'john@example.com', 'count': 5, 'percentage': 0.003},
                    {'value': 'jane@example.com', 'count': 3, 'percentage': 0.002}
                ]
            },
            {
                'name': 'city',
                'dataType': 'VARCHAR(100)',
                'nullCount': 150,
                'nullPercentage': 0.1,
                'uniqueCount': 125,
                'avgLength': 12.3,
                'minLength': 4,
                'maxLength': 28,
                'topValues': [
                    {'value': 'New York', 'count': 15000, 'percentage': 10.0},
                    {'value': 'Los Angeles', 'count': 12000, 'percentage': 8.0},
                    {'value': 'Chicago', 'count': 10000, 'percentage': 6.7}
                ]
            }
        ],
        'qualityIssues': [
            {
                'severity': 'HIGH',
                'type': 'NULL_VALUES',
                'column': 'email',
                'description': 'Email field contains null values',
                'affectedRows': 50,
                'percentage': 0.03
            },
            {
                'severity': 'MEDIUM',
                'type': 'OUT_OF_RANGE',
                'column': 'age',
                'description': 'Age values exceed expected range',
                'affectedRows': 120,
                'percentage': 0.08
            }
        ],
        'correlations': [
            {
                'column1': 'age',
                'column2': 'income',
                'correlationCoefficient': 0.65,
                'strength': 'MODERATE'
            },
            {
                'column1': 'city',
                'column2': 'state',
                'correlationCoefficient': 0.95,
                'strength': 'STRONG'
            }
        ]
    }
    return jsonify(report)


@bp.route('/tables/<tableId>/execute', methods=['POST'])
def execute_profiling(tableId):
    """Trigger profiling for a specific table"""
    # Mock execution response
    response = {
        'message': 'Profiling started successfully',
        'tableId': tableId,
        'status': 'IN_PROGRESS',
        'estimatedTime': 120,
        'startedAt': '2024-02-05T10:00:00Z'
    }
    return jsonify(response)
