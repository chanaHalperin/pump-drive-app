import os
from twilio.rest import Client
from twilio.base.exceptions import TwilioRestException

def sendSms(to: str, message: str):
    account_sid = os.getenv('TEXTME_API_KEY')
    auth_token = os.getenv('TEXTME_AUTH_TOKEN')
    from_phone_number = os.getenv('TEXTME_PHONE_NUMBER')

    client = Client(account_sid, auth_token)

    try:
        message = client.messages.create(
            body=message,
            from_=from_phone_number,
            to=to
        )
        return message.sid
    except TwilioRestException as e:
        print(f"Failed to send SMS: {e}")
        return None
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
        return None
