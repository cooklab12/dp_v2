"""
Legacy Applications routes
"""
from flask import Blueprint, jsonify

bp = Blueprint('legacy', __name__, url_prefix='/api/legacy-apps')


@bp.route('', methods=['GET'])
def get_legacy_apps():
    """Get all legacy applications"""
    # Generate mock legacy applications
    apps = [
        {
            'id': 'app_001',
            'name': 'Customer Billing System',
            'description': 'Legacy mainframe billing application',
            'technology': 'COBOL, DB2',
            'owner': 'Finance IT Team',
            'status': 'ACTIVE',
            'deploymentYear': 1995,
            'dataDependencies': ['customer_master', 'billing_transactions'],
            'migrationPlan': 'Planned for Q3 2025',
            'contact': 'billing.support@company.com',
            'documentation': 'https://wiki.company.com/billing-system'
        },
        {
            'id': 'app_002',
            'name': 'Inventory Management',
            'description': 'Old inventory tracking system',
            'technology': 'Java 1.4, Oracle 10g',
            'owner': 'Operations Team',
            'status': 'DEPRECATED',
            'deploymentYear': 2005,
            'dataDependencies': ['inventory', 'products'],
            'migrationPlan': 'Migration in progress - ETA Q2 2024',
            'contact': 'inventory.ops@company.com',
            'documentation': 'https://wiki.company.com/inventory-legacy'
        },
        {
            'id': 'app_003',
            'name': 'HR Portal',
            'description': 'Classic HR management system',
            'technology': 'ASP.NET, SQL Server',
            'owner': 'HR IT Team',
            'status': 'ACTIVE',
            'deploymentYear': 2008,
            'dataDependencies': ['employees', 'payroll'],
            'migrationPlan': 'Under evaluation',
            'contact': 'hr.it@company.com',
            'documentation': 'https://wiki.company.com/hr-portal'
        },
        {
            'id': 'app_004',
            'name': 'Sales Tracker',
            'description': 'Legacy sales commission tracking',
            'technology': 'Visual Basic 6, Access',
            'owner': 'Sales Operations',
            'status': 'MIGRATION_PLANNED',
            'deploymentYear': 2002,
            'dataDependencies': ['sales_commissions', 'rep_quota'],
            'migrationPlan': 'Will be replaced by new Salesforce integration',
            'contact': 'sales.ops@company.com',
            'documentation': 'https://wiki.company.com/sales-tracker'
        }
    ]
    return jsonify(apps)


@bp.route('/<id>', methods=['GET'])
def get_legacy_app(id):
    """Get specific legacy application by ID"""
    # Mock database
    apps = {
        'app_001': {
            'id': 'app_001',
            'name': 'Customer Billing System',
            'description': 'Legacy mainframe billing application',
            'technology': 'COBOL, DB2',
            'owner': 'Finance IT Team',
            'status': 'ACTIVE',
            'deploymentYear': 1995,
            'dataDependencies': [
                {
                    'tableId': 'tbl_001',
                    'tableName': 'customer_master',
                    'usage': 'Read customer billing information'
                },
                {
                    'tableId': 'tbl_010',
                    'tableName': 'billing_transactions',
                    'usage': 'Write billing records'
                }
            ],
            'migrationPlan': 'Planned for Q3 2025',
            'contact': 'billing.support@company.com',
            'documentation': 'https://wiki.company.com/billing-system',
            'associatedPipelines': [
                {
                    'pipelineId': 'pipe_005',
                    'name': 'Billing Data Feed'
                }
            ],
            'lastUpdated': '2024-01-15T10:00:00Z'
        }
    }

    app = apps.get(id)
    if app:
        return jsonify(app)
    else:
        return jsonify({'error': 'Application not found'}), 404
