"""
Universal Search routes
"""
from flask import Blueprint, jsonify, request
import json
import os

bp = Blueprint('search', __name__, url_prefix='/api/search')

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data')


@bp.route('', methods=['GET'])
def universal_search():
    """Universal search across all modules"""
    query = request.args.get('q', '').lower()

    if not query:
        return jsonify({
            'query': '',
            'dataCatalog': [],
            'rules': [],
            'marketplace': [],
            'wiki': [],
            'pipelines': []
        })

    results = {
        'query': query,
        'dataCatalog': [],
        'rules': [],
        'marketplace': [],
        'wiki': [],
        'pipelines': []
    }

    # Search in data catalog (tables)
    try:
        with open(os.path.join(DATA_DIR, 'tables.json'), 'r') as f:
            tables = json.load(f)

        for table in tables:
            match_type = None
            matched_text = None

            # Check table name
            if query in table.get('name', '').lower():
                match_type = 'table_name'
                matched_text = table['name']
            # Check description
            elif query in table.get('description', '').lower():
                match_type = 'description'
                matched_text = table['description']
            # Check tags
            elif any(query in tag.lower() for tag in table.get('tags', [])):
                match_type = 'tag'
                matched_text = ', '.join(table.get('tags', []))
            # Check columns
            else:
                for col in table.get('columns', []):
                    if query in col.get('name', '').lower():
                        match_type = 'column'
                        matched_text = col['name']
                        break

            if match_type:
                results['dataCatalog'].append({
                    'id': table.get('id'),
                    'tableName': table.get('name'),
                    'domain': table.get('domain'),
                    'description': table.get('description'),
                    'owner': table.get('owner'),
                    'tags': table.get('tags', []),
                    'matchType': match_type,
                    'matchedText': matched_text
                })
    except FileNotFoundError:
        pass

    # Search in quality rules
    try:
        with open(os.path.join(DATA_DIR, 'rules.json'), 'r') as f:
            rules = json.load(f)

        for rule in rules:
            match_type = None

            if query in rule.get('name', '').lower():
                match_type = 'name'
            elif query in rule.get('description', '').lower():
                match_type = 'description'
            elif query in rule.get('targetTable', '').lower():
                match_type = 'target'

            if match_type:
                results['rules'].append({
                    'id': rule.get('id'),
                    'name': rule.get('name'),
                    'description': rule.get('description'),
                    'type': rule.get('type'),
                    'targetTable': rule.get('targetTable'),
                    'targetColumn': rule.get('targetColumn'),
                    'severity': rule.get('severity'),
                    'status': rule.get('status'),
                    'createdBy': rule.get('createdBy'),
                    'passRate': rule.get('passRate'),
                    'matchType': match_type
                })
    except FileNotFoundError:
        pass

    # Search in marketplace APIs
    try:
        with open(os.path.join(DATA_DIR, 'apis.json'), 'r') as f:
            apis = json.load(f)

        for api in apis:
            if query in api.get('name', '').lower() or query in api.get('description', '').lower():
                results['marketplace'].append({
                    'id': api.get('id'),
                    'name': api.get('name'),
                    'description': api.get('description'),
                    'provider': api.get('provider'),
                    'status': api.get('status'),
                    'version': api.get('version'),
                    'endpoint': api.get('endpoint'),
                    'method': api.get('method'),
                    'consumers': api.get('consumers'),
                    'domain': api.get('domain'),
                    'tags': api.get('tags', [])
                })
    except FileNotFoundError:
        pass

    # Search in wiki questions
    try:
        with open(os.path.join(DATA_DIR, 'questions.json'), 'r') as f:
            questions = json.load(f)

        for question in questions:
            match_type = None

            if query in question.get('title', '').lower():
                match_type = 'title'
            elif query in question.get('body', '').lower():
                match_type = 'body'
            elif any(query in tag.lower() for tag in question.get('tags', [])):
                match_type = 'tags'

            if match_type:
                results['wiki'].append({
                    'id': question.get('id'),
                    'title': question.get('title'),
                    'body': question.get('body'),
                    'author': question.get('author'),
                    'tags': question.get('tags', []),
                    'votes': question.get('votes'),
                    'answerCount': question.get('answerCount'),
                    'status': question.get('status'),
                    'matchType': match_type
                })
    except FileNotFoundError:
        pass

    # Search in pipelines
    try:
        with open(os.path.join(DATA_DIR, 'pipelines.json'), 'r') as f:
            pipelines = json.load(f)

        for pipeline in pipelines:
            if query in pipeline.get('name', '').lower() or query in pipeline.get('description', '').lower():
                results['pipelines'].append({
                    'id': pipeline.get('id'),
                    'name': pipeline.get('name'),
                    'description': pipeline.get('description'),
                    'status': pipeline.get('status'),
                    'sourceType': pipeline.get('source', {}).get('type'),
                    'targetType': pipeline.get('target', {}).get('type'),
                    'domain': pipeline.get('domain'),
                    'lastRun': pipeline.get('lastRun')
                })
    except FileNotFoundError:
        pass

    return jsonify(results)


@bp.route('/suggestions', methods=['GET'])
def get_suggestions():
    """Get search suggestions for autocomplete"""
    query = request.args.get('q', '').lower()
    suggestions = []

    if not query:
        return jsonify(suggestions)

    # Get table name suggestions
    try:
        with open(os.path.join(DATA_DIR, 'tables.json'), 'r') as f:
            tables = json.load(f)

        for table in tables:
            if query in table.get('name', '').lower():
                suggestions.append(table['name'])
    except FileNotFoundError:
        pass

    # Get rule name suggestions
    try:
        with open(os.path.join(DATA_DIR, 'rules.json'), 'r') as f:
            rules = json.load(f)

        for rule in rules:
            if query in rule.get('name', '').lower():
                suggestions.append(rule['name'])
    except FileNotFoundError:
        pass

    # Get API name suggestions
    try:
        with open(os.path.join(DATA_DIR, 'apis.json'), 'r') as f:
            apis = json.load(f)

        for api in apis:
            if query in api.get('name', '').lower():
                suggestions.append(api['name'])
    except FileNotFoundError:
        pass

    # Return unique suggestions, limited to 10
    return jsonify(list(set(suggestions))[:10])
