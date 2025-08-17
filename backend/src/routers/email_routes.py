from flask import Blueprint, jsonify, request

from backend.src.services.email import send_email_service


def register_routes(app, mail):
    email_bp = Blueprint('email', __name__)

    @email_bp.route('/send-email', methods=['POST'])
    def send_email():
        data = request.get_json()
        if not data or not all(k in data for k in ('to', 'subject', 'body')):
            return jsonify({'error': 'Missing required fields'}), 400
        return jsonify(
            *send_email_service(mail, data['to'], data['subject'], data['body'])
            )

    app.register_blueprint(email_bp)
