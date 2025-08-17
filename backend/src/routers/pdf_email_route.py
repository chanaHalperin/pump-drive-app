from flask import Blueprint, jsonify, request

from services.email_service import send_email
from services.pdf_service import generate_pdf_from_html


bp = Blueprint('pdf_email', __name__, url_prefix='/api/pdf')

@bp.route('/send', methods=['POST'])
def send_pdf_email():
    data = request.get_json()
    html = data.get('html')
    to_email = data.get('to')

    if not html or not to_email:
        return jsonify({'error': 'Missing HTML content or email'}), 400

    try:
        pdf_path = generate_pdf_from_html(html)
        send_email('Your PDF', 'See attached document', to_email, pdf_path=pdf_path)
        return jsonify({'status': 'Email with PDF sent successfully'})
    except ValueError as ve:
        return jsonify({'error': str(ve)}), 500
    except Exception as e:
        return jsonify({'error': f'Unexpected error: {str(e)}'}), 500
