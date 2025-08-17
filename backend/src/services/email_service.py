from flask_mail import Message

from utils.validation import validate_email


def send_email_service(mail, to_email, subject, body):
    if not validate_email(to_email):
        return {'error': 'Invalid email address'}, 400

    try:
        msg = Message(subject=subject, recipients=[to_email], body=body)
        mail.send(msg)
        return {'message': 'Email sent successfully'}, 200

    except Exception as e:
        return {'error': f'Failed to send email: {str(e)}'}, 500
