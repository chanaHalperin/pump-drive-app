from flask import Flask, request, jsonify
from flask_mail import Mail, Message
from dotenv import load_dotenv
import os
import re

load_dotenv()

MAIL = os.getenv("MAIL")
MAIL_PASSWORD = os.getenv("MAIL_PASSWORD")

app = Flask(__name__)

app.config.update(
    MAIL_SERVER='smtp.gmail.com',
    MAIL_PORT=587,
    MAIL_USE_TLS=True,
    MAIL_USERNAME=MAIL,
    MAIL_PASSWORD=MAIL_PASSWORD,
    MAIL_DEFAULT_SENDER=MAIL
)
mail=Mail(app)

@app.route('/api/send-email', methods=['POST'])
def send_email():
    data = request.get_json()
    to = data.get('to')
    subject = data.get('subject')
    html = data.get('html')

    if not to or not subject or not html:
        return jsonify({'error': 'Missing "to", "subject" or "html" fields'}), 400
    
    if not re.match(r"[^@]+@[^@]+\.[^@]+", to):
        return jsonify({'error': 'Invalid email address'}), 400


    try:
        msg = Message(subject=subject, recipients=[to], html=html)
        mail.send(msg)
        return jsonify({'message': 'Email sent successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)