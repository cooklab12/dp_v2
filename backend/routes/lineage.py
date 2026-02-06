"""
Data Lineage routes
"""
from flask import Blueprint, jsonify
import json
import os

bp = Blueprint('lineage', __name__, url_prefix='/api/lineage')

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data')


@bp.route('/tables/<tableId>/graph', methods=['GET'])
def get_lineage_graph(tableId):
    """Get lineage graph for a specific table matching frontend types"""
    graph = {
        'tableId': tableId,
        'tableName': 'customer_master',
        'domain': 'Sales',
        'currentLayer': 'SILVER',
        'nodes': [
            {
                'id': 'node_src_001',
                'type': 'SOURCE',
                'label': 'CRM Database',
                'layer': 'EXTERNAL',
                'system': 'PostgreSQL',
                'domain': 'Sales',
                'metadata': {
                    'owner': 'CRM Team',
                    'rowCount': 200000,
                    'lastUpdated': '2024-02-04T02:00:00Z',
                    'description': 'Source CRM system'
                }
            },
            {
                'id': 'node_tbl_001',
                'type': 'TABLE',
                'label': 'customer_master',
                'layer': 'SILVER',
                'system': 'Data Lake',
                'domain': 'Sales',
                'metadata': {
                    'owner': 'Data Platform Team',
                    'rowCount': 150000,
                    'lastUpdated': '2024-02-04T09:00:00Z',
                    'description': 'Master customer table'
                }
            },
            {
                'id': 'node_trans_001',
                'type': 'TABLE',
                'label': 'customer_enriched',
                'layer': 'GOLD',
                'system': 'Data Warehouse',
                'domain': 'Sales',
                'metadata': {
                    'owner': 'Analytics Team',
                    'rowCount': 145000,
                    'lastUpdated': '2024-02-04T10:00:00Z',
                    'description': 'Enriched customer data'
                }
            },
            {
                'id': 'node_tgt_001',
                'type': 'SYSTEM',
                'label': 'Analytics Warehouse',
                'layer': 'GOLD',
                'system': 'Snowflake',
                'domain': 'Sales',
                'metadata': {
                    'owner': 'Enterprise Analytics',
                    'description': 'Enterprise data warehouse'
                }
            }
        ],
        'edges': [
            {
                'id': 'edge_001',
                'source': 'node_src_001',
                'target': 'node_tbl_001',
                'transformationType': 'FULL_LOAD',
                'schedule': 'Daily 2 AM',
                'isActive': True
            },
            {
                'id': 'edge_002',
                'source': 'node_tbl_001',
                'target': 'node_trans_001',
                'transformationType': 'MERGE',
                'schedule': 'Daily 3 AM',
                'isActive': True
            },
            {
                'id': 'edge_003',
                'source': 'node_trans_001',
                'target': 'node_tgt_001',
                'transformationType': 'INCREMENTAL',
                'schedule': 'Daily 4 AM',
                'isActive': True
            }
        ],
        'upstreamSystems': [
            {
                'id': 'sys_001',
                'name': 'CRM Database',
                'type': 'PostgreSQL',
                'connectionType': 'JDBC',
                'status': 'ACTIVE',
                'lastSync': '2024-02-04T02:00:00Z',
                'tableCount': 25
            }
        ],
        'transformations': [
            {
                'id': 'trans_001',
                'name': 'Customer Data Cleaning',
                'sourceLayer': 'BRONZE',
                'targetLayer': 'SILVER',
                'type': 'CLEANING',
                'description': 'Remove duplicates and standardize formats',
                'rules': ['Remove null emails', 'Standardize phone formats'],
                'status': 'ACTIVE',
                'recordsProcessed': 150000,
                'lastRun': '2024-02-04T03:00:00Z'
            }
        ]
    }
    return jsonify(graph)


@bp.route('/nodes', methods=['GET'])
def get_nodes():
    """Get all lineage nodes"""
    nodes = [
        {
            'id': 'node_src_001',
            'type': 'SOURCE',
            'label': 'CRM Database',
            'metadata': {'systemType': 'PostgreSQL'}
        },
        {
            'id': 'node_tbl_001',
            'type': 'TABLE',
            'label': 'customer_master',
            'metadata': {'domain': 'Sales'}
        },
        {
            'id': 'node_tgt_001',
            'type': 'TARGET',
            'label': 'Analytics DW',
            'metadata': {'systemType': 'Snowflake'}
        }
    ]
    return jsonify(nodes)


@bp.route('/edges', methods=['GET'])
def get_edges():
    """Get all lineage edges"""
    edges = [
        {
            'id': 'edge_001',
            'source': 'node_src_001',
            'target': 'node_tbl_001',
            'label': 'ETL Pipeline',
            'transformationType': 'FULL_LOAD'
        },
        {
            'id': 'edge_002',
            'source': 'node_tbl_001',
            'target': 'node_tgt_001',
            'label': 'Load',
            'transformationType': 'INCREMENTAL'
        }
    ]
    return jsonify(edges)


@bp.route('/metrics', methods=['GET'])
def get_metrics():
    """Get lineage metrics"""
    metrics = {
        'totalNodes': 45,
        'totalEdges': 78,
        'sourceSystems': 12,
        'targetSystems': 8,
        'transformations': 25,
        'avgDepth': 3.2,
        'maxDepth': 7
    }
    return jsonify(metrics)


@bp.route('/tables/<tableId>/column-lineage', methods=['GET'])
def get_column_lineage(tableId):
    """Get column-level lineage for a table"""
    # Return array matching ColumnLineage interface
    column_lineage = [
        {
            'sourceColumnId': 'src_col_001',
            'sourceColumnName': 'cust_id',
            'sourceTable': 'customers',
            'sourceLayer': 'BRONZE',
            'targetColumnId': 'tgt_col_001',
            'targetColumnName': 'customer_id',
            'targetTable': 'customer_master',
            'targetLayer': 'SILVER',
            'transformationLogic': {
                'type': 'CALCULATE',
                'sqlExpression': 'CAST(source AS INTEGER)',
                'businessRule': 'Convert customer ID to integer',
                'appliedRules': ['Type conversion', 'NULL handling']
            },
            'transformations': ['Type conversion: VARCHAR -> INTEGER', 'NULL handling: Default to 0'],
            'dataType': 'INTEGER',
            'isPrimaryKey': True
        },
        {
            'sourceColumnId': 'src_col_002',
            'sourceColumnName': 'email_address',
            'sourceTable': 'customers',
            'sourceLayer': 'BRONZE',
            'targetColumnId': 'tgt_col_002',
            'targetColumnName': 'email',
            'targetTable': 'customer_master',
            'targetLayer': 'SILVER',
            'transformationLogic': {
                'type': 'CLEAN',
                'sqlExpression': 'LOWER(TRIM(source))',
                'businessRule': 'Normalize email addresses',
                'appliedRules': ['Trim whitespace', 'Lowercase conversion', 'Format validation']
            },
            'transformations': ['Trim whitespace', 'Lowercase conversion', 'Format validation'],
            'dataType': 'VARCHAR(255)',
            'isPrimaryKey': False
        }
    ]
    return jsonify(column_lineage)


@bp.route('/tables/dependencies', methods=['GET'])
def get_dependencies():
    """Get table dependencies"""
    # Return format matching TableDependency interface
    dependencies = {
        'dependencies': [
            {
                'table': 'customer_master',
                'dependsOn': ['crm_customers', 'email_subscriptions'],
                'layer': 'SILVER',
                'upstreamTables': ['crm_customers', 'email_subscriptions'],
                'upstreamSystems': ['CRM Database', 'Email Service']
            },
            {
                'table': 'sales_transactions',
                'dependsOn': ['customer_master', 'product_catalog'],
                'layer': 'SILVER',
                'upstreamTables': ['pos_transactions', 'customer_master', 'product_catalog'],
                'upstreamSystems': ['POS Systems', 'Data Lake', 'ERP System']
            }
        ]
    }
    return jsonify(dependencies)


@bp.route('/columns/rules', methods=['GET'])
def get_transformation_rules():
    """Get column transformation rules"""
    # Return format matching ColumnRule interface
    rules = {
        'columnRules': [
            {
                'columnName': 'email',
                'sourceLayer': 'BRONZE',
                'targetLayer': 'SILVER',
                'rules': ['Trim whitespace', 'Lowercase conversion', 'Format validation'],
                'sqlLogic': 'LOWER(TRIM(email_address))',
                'dataQualityCheck': 'Validate email format using REGEXP'
            },
            {
                'columnName': 'phone',
                'sourceLayer': 'BRONZE',
                'targetLayer': 'SILVER',
                'rules': ['Extract digits', 'Format as (XXX) XXX-XXXX'],
                'sqlLogic': 'REGEXP_REPLACE(phone, \'[^0-9]\', \'\')',
                'dataQualityCheck': 'Check phone number length'
            },
            {
                'columnName': 'customer_id',
                'sourceLayer': 'BRONZE',
                'targetLayer': 'SILVER',
                'rules': ['Type conversion', 'NULL handling'],
                'sqlLogic': 'CAST(cust_id AS INTEGER)',
                'dataQualityCheck': 'Ensure customer_id is NOT NULL'
            }
        ]
    }
    return jsonify(rules)


@bp.route('/tables/<tableId>/sql', methods=['GET'])
def get_sql(tableId):
    """Get SQL for table lineage"""
    # Return array matching TransformationSQL interface
    sql = [
        {
            'layer': 'BRONZE',
            'description': 'Extract from CRM system',
            'sql': 'SELECT * FROM crm.customers WHERE is_deleted = FALSE'
        },
        {
            'layer': 'SILVER',
            'description': 'Clean and standardize customer data',
            'sql': '''SELECT
    CAST(cust_id AS INTEGER) AS customer_id,
    LOWER(TRIM(email_address)) AS email,
    REGEXP_REPLACE(phone_number, '[^0-9]', '') AS phone,
    first_name,
    last_name,
    created_at
FROM crm_customers
WHERE is_deleted = FALSE
    AND created_at >= '2020-01-01'
'''
        },
        {
            'layer': 'GOLD',
            'description': 'Enrich with analytics attributes',
            'sql': 'SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC) as rank FROM customer_master'
        }
    ]
    return jsonify(sql)
