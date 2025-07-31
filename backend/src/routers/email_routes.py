from flask import request, jsonify
from services.email_service import send_email_service

def register_routes(app, mail):
    @app.route('/api/send-email', methods=['POST'])
    def send_email():
        
        data = request.get_json()
        to = (data.get('to') or '').strip()
        subject = (data.get('subject') or '').strip()
        html = (data.get('html') or '').strip()

        if not to or (not subject and not html):
            return jsonify({'error': 'Missing "to", "subject" or "html" fields'}), 400

        response, status = send_email_service(mail, to, subject, html)
        return jsonify(response), status
