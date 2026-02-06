"""
Knowledge Wiki routes
"""
from flask import Blueprint, jsonify, request
import json
import os

bp = Blueprint('wiki', __name__, url_prefix='/api/wiki')

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'data')


@bp.route('/questions', methods=['GET'])
def get_questions():
    """Get all wiki questions"""
    try:
        with open(os.path.join(DATA_DIR, 'questions.json'), 'r') as f:
            questions = json.load(f)
        return jsonify(questions)
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/questions/search', methods=['GET'])
def search_questions():
    """Search questions by query"""
    query = request.args.get('q', '').lower()

    if not query:
        return jsonify([])

    try:
        with open(os.path.join(DATA_DIR, 'questions.json'), 'r') as f:
            questions = json.load(f)

        results = []
        for q in questions:
            if (query in q.get('title', '').lower() or
                query in q.get('body', '').lower() or
                any(query in tag.lower() for tag in q.get('tags', []))):
                results.append(q)

        return jsonify(results)
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/questions/by-domain', methods=['GET'])
def get_questions_by_domain():
    """Get questions filtered by domain"""
    domain = request.args.get('domain')

    if not domain:
        return jsonify([])

    try:
        with open(os.path.join(DATA_DIR, 'questions.json'), 'r') as f:
            questions = json.load(f)

        filtered = [q for q in questions if domain in q.get('tags', [])]
        return jsonify(filtered)
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/questions/by-tag', methods=['GET'])
def get_questions_by_tag():
    """Get questions filtered by tag"""
    tag = request.args.get('tag')

    if not tag:
        return jsonify([])

    try:
        with open(os.path.join(DATA_DIR, 'questions.json'), 'r') as f:
            questions = json.load(f)

        filtered = [q for q in questions if tag in q.get('tags', [])]
        return jsonify(filtered)
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/questions/<id>', methods=['GET'])
def get_question(id):
    """Get specific question by ID"""
    try:
        with open(os.path.join(DATA_DIR, 'questions.json'), 'r') as f:
            questions = json.load(f)

        question = next((q for q in questions if q.get('id') == id), None)

        if question:
            return jsonify(question)
        else:
            return jsonify({'error': 'Question not found'}), 404
    except FileNotFoundError:
        return jsonify({'error': 'Questions data not found'}), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/tags', methods=['GET'])
def get_tags():
    """Get all unique tags from questions"""
    try:
        with open(os.path.join(DATA_DIR, 'questions.json'), 'r') as f:
            questions = json.load(f)

        tags = set()
        for q in questions:
            tags.update(q.get('tags', []))

        return jsonify(sorted(list(tags)))
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/domains', methods=['GET'])
def get_domains():
    """Get all unique domains from questions"""
    try:
        with open(os.path.join(DATA_DIR, 'questions.json'), 'r') as f:
            questions = json.load(f)

        domains = set()
        for q in questions:
            domains.update(q.get('tags', []))  # Tags serve as domains

        return jsonify(sorted(list(domains)))
    except FileNotFoundError:
        return jsonify([]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/stats', methods=['GET'])
def get_stats():
    """Get wiki statistics"""
    try:
        with open(os.path.join(DATA_DIR, 'questions.json'), 'r') as f:
            questions = json.load(f)

        total_questions = len(questions)
        answered = sum(1 for q in questions if q.get('status') == 'ANSWERED')
        total_votes = sum(q.get('votes', 0) for q in questions)

        return jsonify({
            'totalQuestions': total_questions,
            'answeredQuestions': answered,
            'unansweredQuestions': total_questions - answered,
            'totalVotes': total_votes,
            'totalViews': sum(q.get('viewCount', 0) for q in questions),
            'topContributors': [
                {'name': 'Alice Johnson', 'contributions': 45},
                {'name': 'Bob Williams', 'contributions': 38},
                {'name': 'Carol Davis', 'contributions': 32}
            ]
        })
    except FileNotFoundError:
        return jsonify({
            'totalQuestions': 0,
            'answeredQuestions': 0,
            'unansweredQuestions': 0,
            'totalVotes': 0,
            'totalViews': 0,
            'topContributors': []
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/ai/ask', methods=['POST'])
def ai_ask():
    """Get AI-generated answer"""
    data = request.get_json()
    question = data.get('question', '')

    # Mock AI response
    response = {
        'answer': f"Based on your question about '{question}', here are some suggestions:\n\n1. Review the data quality rules for the relevant tables\n2. Check the data lineage to understand the data flow\n3. Consider creating a custom quality rule\n\nWould you like more specific guidance?",
        'confidence': 0.87,
        'relatedArticles': [
            'Data Quality Best Practices',
            'Understanding Lineage',
            'Rule Creation Guide'
        ],
        'suggestedQuestions': [
            'How do I create a custom rule?',
            'What is data lineage?',
            'How to monitor data quality?'
        ]
    }
    return jsonify(response)


@bp.route('/ai/check', methods=['POST'])
def ai_check():
    """Check AI capability"""
    return jsonify({
        'enabled': True,
        'model': 'gpt-4',
        'capabilities': [
            'answer_questions',
            'suggest_rules',
            'explain_lineage',
            'recommend_best_practices'
        ]
    })


@bp.route('/groups', methods=['GET'])
def get_groups():
    """Get expert groups"""
    groups = [
        {
            'id': 'group_001',
            'name': 'Data Quality Experts',
            'description': 'Team specializing in data quality and validation',
            'memberCount': 12,
            'specialization': 'Quality Rules',
            'avatar': 'DQ'
        },
        {
            'id': 'group_002',
            'name': 'Pipeline Architects',
            'description': 'Experts in data pipeline design and optimization',
            'memberCount': 8,
            'specialization': 'Pipelines',
            'avatar': 'PA'
        },
        {
            'id': 'group_003',
            'name': 'Data Stewards',
            'description': 'Data governance and stewardship team',
            'memberCount': 15,
            'specialization': 'Governance',
            'avatar': 'DS'
        }
    ]
    return jsonify(groups)


@bp.route('/groups/<id>', methods=['GET'])
def get_group_details(id):
    """Get specific group details"""
    groups = {
        'group_001': {
            'id': 'group_001',
            'name': 'Data Quality Experts',
            'description': 'Team specializing in data quality and validation',
            'memberCount': 12,
            'specialization': 'Quality Rules',
            'avatar': 'DQ',
            'members': [
                {'name': 'Alice Johnson', 'role': 'Lead'},
                {'name': 'Bob Williams', 'role': 'Member'},
                {'name': 'Carol Davis', 'role': 'Member'}
            ],
            'recentActivity': 23
        }
    }

    group = groups.get(id)
    if group:
        return jsonify(group)
    else:
        return jsonify({'error': 'Group not found'}), 404
