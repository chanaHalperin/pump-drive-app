import os
import tempfile

from flask import Blueprint, jsonify, request

from services.email_service import send_email_service
from backend.src.services.pdf import generate_pdf_from_html


def register_routes(app, mail):
    email_bp = Blueprint('email', __name__)

    @email_bp.route('/send-email', methods=['POST'])
    def send_email():
        data = request.get_json()

        required_fields = ('to', 'subject', 'body', 'html')
        if not data or not all(k in data for k in required_fields):
            return jsonify({'error': 'Missing required fields'}), 400

        try:
            with tempfile.NamedTemporaryFile(delete=False, suffix='.pdf') as tmp_file:
                pdf_path = generate_pdf_from_html(data.get('html'), tmp_file.name)

            if not os.path.exists(pdf_path):
                return jsonify({'error': 'PDF generation failed'}), 500

            result, status_code = send_email_service(mail, data['to'], data['subject'], data['body'], pdf_path)  # noqa: E501
            os.remove(pdf_path)
            return jsonify(result), status_code

        except ValueError as ve:
            return jsonify({'error': str(ve)}), 500
        except Exception as e:
            return jsonify({'error': f'Unexpected error: {str(e)}'}), 500

    app.register_blueprint(email_bp)
