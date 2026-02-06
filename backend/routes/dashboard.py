"""
Personal Dashboard routes
"""
from flask import Blueprint, jsonify
from datetime import datetime, timedelta

bp = Blueprint('dashboard', __name__, url_prefix='/api/dashboard')


@bp.route('/user', methods=['GET'])
def get_user_dashboard():
    """Get user's personal dashboard data"""
    dashboard = {
        'pendingActions': [
            {
                'id': 'action_001',
                'type': 'ACCESS_APPROVAL',
                'title': 'Approve access request for sales_transactions',
                'description': 'John Doe requested WRITE access',
                'priority': 'MEDIUM',
                'createdAt': '2024-02-04T16:00:00Z',
                'actionUrl': '/access'
            },
            {
                'id': 'action_002',
                'type': 'RULE_APPROVAL',
                'title': 'Review new quality rule',
                'description': 'Sales Amount Range Check pending approval',
                'priority': 'HIGH',
                'createdAt': '2024-02-05T09:00:00Z',
                'actionUrl': '/rules'
            }
        ],
        'myRules': [
            {
                'id': 'rule_001',
                'name': 'Customer Email Validation',
                'status': 'ACTIVE',
                'lastRun': '2024-02-05T08:00:00Z',
                'passRate': 98.5
            },
            {
                'id': 'rule_002',
                'name': 'Sales Amount Range Check',
                'status': 'ACTIVE',
                'lastRun': '2024-02-05T08:00:00Z',
                'passRate': 99.2
            },
            {
                'id': 'rule_003',
                'name': 'Product Code Pattern',
                'status': 'DRAFT',
                'lastRun': None,
                'passRate': 0
            }
        ],
        'recentActivity': [
            {
                'id': 'act_001',
                'action': 'Created',
                'description': 'Created rule "Product Code Pattern"',
                'timestamp': '2024-02-05T09:30:00Z',
                'icon': 'Add'
            },
            {
                'id': 'act_002',
                'action': 'Requested',
                'description': 'Requested access to customer_master table',
                'timestamp': '2024-02-04T14:20:00Z',
                'icon': 'Lock'
            },
            {
                'id': 'act_003',
                'action': 'Executed',
                'description': 'Manual execution of Sales ETL pipeline',
                'timestamp': '2024-02-04T10:00:00Z',
                'icon': 'PlayArrow'
            },
            {
                'id': 'act_004',
                'action': 'Posted',
                'description': 'Posted question in Knowledge Wiki',
                'timestamp': '2024-02-03T16:45:00Z',
                'icon': 'QuestionAnswer'
            }
        ],
        'bookmarks': [
            {
                'id': 'tbl_001',
                'name': 'customer_master',
                'type': 'TABLE',
                'domain': 'Sales',
                'createdAt': '2024-01-15T10:00:00Z'
            },
            {
                'id': 'rule_001',
                'name': 'Customer Email Validation',
                'type': 'RULE',
                'domain': 'Sales',
                'createdAt': '2024-01-20T14:30:00Z'
            },
            {
                'id': 'pipe_002',
                'name': 'Sales ETL',
                'type': 'PIPELINE',
                'domain': 'Sales',
                'createdAt': '2024-01-25T09:15:00Z'
            }
        ],
        'notifications': [
            {
                'id': 'notif_001',
                'message': 'Quality rule "Customer Email Validation" failed 3 times',
                'type': 'ERROR',
                'timestamp': '2024-02-05T08:30:00Z',
                'read': False
            },
            {
                'id': 'notif_002',
                'message': 'Your access request for orders table was approved',
                'type': 'SUCCESS',
                'timestamp': '2024-02-04T16:45:00Z',
                'read': False
            },
            {
                'id': 'notif_003',
                'message': 'Profiling report completed for customer_master',
                'type': 'INFO',
                'timestamp': '2024-02-04T09:00:00Z',
                'read': True
            }
        ],
        'summaryMetrics': {
            'myRulesCount': 8,
            'pendingApprovals': 3,
            'activePipelines': 2,
            'bookmarksCount': 12,
            'unreadNotifications': 2
        }
    }
    return jsonify(dashboard)


@bp.route('/pending-actions', methods=['GET'])
def get_pending_actions():
    """Get items awaiting user's action"""
    actions = [
        {
            'id': 'action_001',
            'type': 'ACCESS_APPROVAL',
            'title': 'Approve access request for sales_transactions',
            'description': 'John Doe requested WRITE access',
            'priority': 'MEDIUM',
            'submittedBy': 'john.doe@company.com',
            'submittedAt': '2024-02-04T16:00:00Z'
        },
        {
            'id': 'action_002',
            'type': 'RULE_APPROVAL',
            'title': 'Review new quality rule',
            'description': 'Sales Amount Range Check pending approval',
            'priority': 'HIGH',
            'submittedBy': 'jane.smith@company.com',
            'submittedAt': '2024-02-05T09:00:00Z'
        },
        {
            'id': 'action_003',
            'type': 'PIPELINE_APPROVAL',
            'title': 'Approve pipeline deployment',
            'description': 'Inventory Sync Pipeline ready for production',
            'priority': 'HIGH',
            'submittedBy': 'pipeline.team@company.com',
            'submittedAt': '2024-02-03T14:30:00Z'
        },
        {
            'id': 'action_004',
            'type': 'ACCESS_APPROVAL',
            'title': 'Approve API access',
            'description': 'Jane Smith requested access to Analytics API',
            'priority': 'LOW',
            'submittedBy': 'jane.smith@company.com',
            'submittedAt': '2024-02-05T09:15:00Z'
        }
    ]
    return jsonify(actions)


@bp.route('/notifications', methods=['GET'])
def get_notifications():
    """Get user's notifications"""
    notifications = [
        {
            'id': 'notif_001',
            'type': 'INFO',
            'title': 'Rule execution completed',
            'message': 'Customer Email Validation rule completed with 98.5% pass rate',
            'timestamp': '2024-02-05T08:00:00Z',
            'read': False
        },
        {
            'id': 'notif_002',
            'type': 'WARNING',
            'title': 'Pipeline delay',
            'message': 'Sales ETL pipeline is running 15 minutes behind schedule',
            'timestamp': '2024-02-05T07:30:00Z',
            'read': False
        },
        {
            'id': 'notif_003',
            'type': 'SUCCESS',
            'title': 'Access request approved',
            'message': 'Your request for Customer Data API access has been approved',
            'timestamp': '2024-02-04T10:00:00Z',
            'read': True
        },
        {
            'id': 'notif_004',
            'type': 'MENTION',
            'title': 'You were mentioned in a discussion',
            'message': 'Alice Johnson mentioned you in "Data Quality Best Practices"',
            'timestamp': '2024-02-04T09:15:00Z',
            'read': True
        },
        {
            'id': 'notif_005',
            'type': 'INFO',
            'title': 'Weekly report available',
            'message': 'Your weekly data quality report is now available',
            'timestamp': '2024-02-03T08:00:00Z',
            'read': True
        }
    ]
    return jsonify(notifications)
