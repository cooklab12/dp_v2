"""
Flask route blueprints for Data Enterprise Portal
"""
from . import search, catalog, profiling, marketplace, lineage
from . import quality, operations, pipelines, wiki, access
from . import legacy, dashboard

__all__ = [
    'search', 'catalog', 'profiling', 'marketplace', 'lineage',
    'quality', 'operations', 'pipelines', 'wiki', 'access',
    'legacy', 'dashboard'
]
