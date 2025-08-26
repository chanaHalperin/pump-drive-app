import os
import tempfile

from flask import Blueprint, jsonify, request

from services.email import send_email_service
from services.pdf import generate_pdf_from_html
from utils.logger import ERROR_LOGGER, INFO_LOGGER


def register_routes(app, mail):
    email_bp = Blueprint('email', __name__, url_prefix='/api/email')

    @email_bp.route('/send-email', methods=['POST'])
    def send_email():
        data = request.get_json()
        required_fields = ('to', 'subject', 'body', 'html')

        if not data or not all(k in data for k in required_fields):
            ERROR_LOGGER.warning(f'Missing required fields in request: {data}')
            return jsonify({'error': 'Missing required fields'}), 400

        try:
            with tempfile.NamedTemporaryFile(delete=False, suffix='.pdf') as tmp_file:
                pdf_path = generate_pdf_from_html(data.get('html'), tmp_file.name)

            if not os.path.exists(pdf_path):
                ERROR_LOGGER.error(f'PDF generation failed for data: {data}')
                return jsonify({'error': 'PDF generation failed'}), 500

            result, status_code = send_email_service(
                mail, data['to'], data['subject'], data['body'], pdf_path
            )

            os.remove(pdf_path)
            INFO_LOGGER.info(f'Email sent successfully to {data["to"]}')
            return jsonify(result), status_code

        except ValueError as ve:
            ERROR_LOGGER.error(f'ValueError while sending email: {ve}')
            return jsonify({'error': str(ve)}), 500
        except Exception as e:
            ERROR_LOGGER.error(f'Unexpected error while sending email: {e}')
            return jsonify({'error': f'Unexpected error: {str(e)}'}), 500

    app.register_blueprint(email_bp)
