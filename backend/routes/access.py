"""
Access Requests routes
"""
from flask import Blueprint, jsonify
from datetime import datetime, timedelta

bp = Blueprint('access', __name__, url_prefix='/api/access-requests')


@bp.route('/my-requests', methods=['GET'])
def get_my_requests():
    """Get access requests submitted by current user"""
    # Generate mock access requests
    requests = [
        {
            'id': 'req_001',
            'requester': 'current.user@company.com',
            'resourceType': 'TABLE',
            'resourceId': 'tbl_001',
            'resourceName': 'customer_master',
            'accessLevel': 'READ',
            'justification': 'Need access for Q1 sales analysis',
            'duration': 'TEMPORARY',
            'expiryDate': '2024-03-31',
            'status': 'PENDING',
            'submittedAt': '2024-02-01T10:00:00Z',
            'reviewedBy': None,
            'reviewedAt': None
        },
        {
            'id': 'req_002',
            'requester': 'current.user@company.com',
            'resourceType': 'API',
            'resourceId': 'api_001',
            'resourceName': 'Customer Data API',
            'accessLevel': 'READ',
            'justification': 'Integration with reporting tool',
            'duration': 'PERMANENT',
            'expiryDate': None,
            'status': 'APPROVED',
            'submittedAt': '2024-01-15T14:30:00Z',
            'reviewedBy': 'data.steward@company.com',
            'reviewedAt': '2024-01-16T09:00:00Z'
        },
        {
            'id': 'req_003',
            'requester': 'current.user@company.com',
            'resourceType': 'PIPELINE',
            'resourceId': 'pipe_001',
            'resourceName': 'Customer Data Ingestion',
            'accessLevel': 'ADMIN',
            'justification': 'Need to modify pipeline configuration',
            'duration': 'TEMPORARY',
            'expiryDate': '2024-02-15',
            'status': 'REJECTED',
            'submittedAt': '2024-01-20T11:00:00Z',
            'reviewedBy': 'pipeline.owner@company.com',
            'reviewedAt': '2024-01-21T08:30:00Z'
        }
    ]
    return jsonify(requests)


@bp.route('/pending-approvals', methods=['GET'])
def get_pending_approvals():
    """Get access requests awaiting approval"""
    # Generate mock pending approvals
    approvals = [
        {
            'id': 'req_004',
            'requester': 'john.doe@company.com',
            'resourceType': 'TABLE',
            'resourceId': 'tbl_005',
            'resourceName': 'sales_transactions',
            'accessLevel': 'WRITE',
            'justification': 'Need to update transaction records',
            'duration': 'TEMPORARY',
            'expiryDate': '2024-03-01',
            'status': 'PENDING',
            'submittedAt': '2024-02-04T16:00:00Z'
        },
        {
            'id': 'req_005',
            'requester': 'jane.smith@company.com',
            'resourceType': 'API',
            'resourceId': 'api_003',
            'resourceName': 'Analytics API',
            'accessLevel': 'READ',
            'justification': 'Dashboard development',
            'duration': 'PERMANENT',
            'expiryDate': None,
            'status': 'PENDING',
            'submittedAt': '2024-02-05T09:15:00Z'
        },
        {
            'id': 'req_006',
            'requester': 'bob.johnson@company.com',
            'resourceType': 'TABLE',
            'resourceId': 'tbl_002',
            'resourceName': 'orders',
            'accessLevel': 'READ',
            'justification': 'Quarterly reporting',
            'duration': 'TEMPORARY',
            'expiryDate': '2024-02-20',
            'status': 'PENDING',
            'submittedAt': '2024-02-05T10:30:00Z'
        }
    ]
    return jsonify(approvals)
