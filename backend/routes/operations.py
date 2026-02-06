"""
Operations Dashboard routes
"""
from flask import Blueprint, jsonify
from datetime import datetime, timedelta

bp = Blueprint('operations', __name__, url_prefix='/api/operations')


@bp.route('/dashboard', methods=['GET'])
def get_dashboard():
    """Get operations dashboard metrics"""
    dashboard = {
        'totalRules': 45,
        'activeRules': 38,
        'activePipelines': 12,
        'dataQualityScore': 94.5,
        'failedJobs24h': 3,
        'totalJobs24h': 45,
        'qualityTrend': [
            {'date': '2024-01-01', 'score': 91.2, 'passed': 1150, 'failed': 45},
            {'date': '2024-01-08', 'score': 92.5, 'passed': 1180, 'failed': 52},
            {'date': '2024-01-15', 'score': 93.1, 'passed': 1200, 'failed': 48},
            {'date': '2024-01-22', 'score': 93.8, 'passed': 1195, 'failed': 55},
            {'date': '2024-01-29', 'score': 94.5, 'passed': 1182, 'failed': 68}
        ],
        'rulesByStatus': {
            'ACTIVE': 38,
            'DRAFT': 5,
            'DISABLED': 2
        },
        'topFailedRules': [
            {'id': 'rule_001', 'name': 'Email Validation', 'failCount': 23, 'passRate': 98.5, 'lastFailure': '2024-02-05T08:30:00Z'},
            {'id': 'rule_002', 'name': 'Phone Format Check', 'failCount': 15, 'passRate': 97.2, 'lastFailure': '2024-02-05T07:45:00Z'},
            {'id': 'rule_003', 'name': 'Age Range Validation', 'failCount': 8, 'passRate': 99.1, 'lastFailure': '2024-02-05T06:15:00Z'}
        ],
        'pipelineExecutionTimes': [
            {'name': 'Customer Ingestion', 'avgTime': 45.2, 'lastRun': '2024-02-05T08:00:00Z', 'status': 'SUCCESS'},
            {'name': 'Sales ETL', 'avgTime': 32.8, 'lastRun': '2024-02-05T07:30:00Z', 'status': 'SUCCESS'},
            {'name': 'Inventory Sync', 'avgTime': 28.5, 'lastRun': '2024-02-05T09:00:00Z', 'status': 'RUNNING'}
        ],
        'recentAlerts': [
            {'id': 'alert_001', 'message': 'Customer email validation failed 23 times in last hour', 'severity': 'HIGH', 'timestamp': '2024-02-05T09:30:00Z', 'acknowledged': False},
            {'id': 'alert_002', 'message': 'Sales ETL pipeline running 15 minutes behind schedule', 'severity': 'MEDIUM', 'timestamp': '2024-02-05T08:45:00Z', 'acknowledged': False}
        ],
        'systemHealth': {
            'overall': 'HEALTHY',
            'cpuUsage': 45.2,
            'memoryUsage': 62.8,
            'diskUsage': 54.3,
            'services': [
                {'name': 'API Server', 'status': 'RUNNING', 'uptime': 99.9},
                {'name': 'Database', 'status': 'RUNNING', 'uptime': 99.8},
                {'name': 'Message Queue', 'status': 'RUNNING', 'uptime': 99.9}
            ]
        }
    }
    return jsonify(dashboard)


@bp.route('/alerts', methods=['GET'])
def get_alerts():
    """Get recent alerts"""
    alerts = [
        {
            'id': 'alert_001',
            'severity': 'HIGH',
            'message': 'Customer email validation failed 23 times in last hour',
            'timestamp': '2024-02-05T09:30:00Z',
            'acknowledged': False
        },
        {
            'id': 'alert_002',
            'severity': 'MEDIUM',
            'message': 'Sales ETL pipeline running 15 minutes behind schedule',
            'timestamp': '2024-02-05T08:45:00Z',
            'acknowledged': False
        },
        {
            'id': 'alert_003',
            'severity': 'LOW',
            'message': 'Data profiling completed for orders table',
            'timestamp': '2024-02-05T07:00:00Z',
            'acknowledged': True
        }
    ]
    return jsonify(alerts)


@bp.route('/jobs/history', methods=['GET'])
def get_job_history():
    """Get job execution history"""
    history = []
    base_date = datetime.now()

    jobs = [
        {'name': 'Customer Ingestion', 'type': 'PIPELINE'},
        {'name': 'Email Validation', 'type': 'QUALITY_RULE'},
        {'name': 'Sales ETL', 'type': 'PIPELINE'},
        {'name': 'Data Profiling', 'type': 'PROFILE'}
    ]

    for i in range(20):
        job = jobs[i % len(jobs)]
        execution_date = base_date - timedelta(hours=i)

        history.append({
            'jobId': f'job_{i}',
            'name': job['name'],
            'type': job['type'],
            'status': 'SUCCESS' if i % 5 != 0 else 'FAILED',
            'startTime': execution_date.isoformat(),
            'duration': 120 + (i * 10),
            'recordsProcessed': 50000 + (i * 1000)
        })

    return jsonify(history)


@bp.route('/system-health', methods=['GET'])
def get_system_health():
    """Get system health metrics"""
    health = {
        'overall': 'HEALTHY',
        'components': [
            {
                'name': 'API Server',
                'status': 'OPERATIONAL',
                'uptime': '99.9%',
                'responseTime': 45
            },
            {
                'name': 'Database',
                'status': 'OPERATIONAL',
                'uptime': '99.8%',
                'connections': 25
            },
            {
                'name': 'Pipeline Engine',
                'status': 'OPERATIONAL',
                'activeJobs': 3,
                'queueDepth': 0
            },
            {
                'name': 'Quality Rules Engine',
                'status': 'DEGRADED',
                'activeRules': 38,
                'failedRules': 2
            }
        ],
        'metrics': {
            'cpuUsage': 45.2,
            'memoryUsage': 62.8,
            'diskUsage': 58.3,
            'networkIn': 1024.5,
            'networkOut': 2048.7
        }
    }
    return jsonify(health)
