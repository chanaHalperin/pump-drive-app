from flask_mail import Message
from email_validator import validate_email, EmailNotValidError
import logging

logger = logging.getLogger(__name__)

def send_email_service(mail, to, subject, html):
    try:
        valid = validate_email(to)
        to = valid.email
    except EmailNotValidError:
        logger.exception("Invalid email address")
        return {'error': 'Invalid email address'}, 400

    try:
        msg = Message(subject=subject, recipients=[to], html=html)
        mail.send(msg)
        return {'message': 'Email sent successfully'}, 200
    except Exception:
        logger.exception("Failed to send email")
        return {'error': 'Internal server error'}, 500
