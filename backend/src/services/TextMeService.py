import os
from twilio.rest import Client
from twilio.base.exceptions import TwilioRestException

class SMSConfig:
    def __init__(self):
        self.account_sid = os.getenv('TEXTME_API_KEY')
        self.auth_token = os.getenv('TEXTME_AUTH_TOKEN')
        self.from_phone_number = os.getenv('TEXTME_PHONE_NUMBER')

    def get_client(self):
        return Client(self.account_sid, self.auth_token)

def sendSms(to: str, message: str):
    sms_config = SMSConfig()
    client = sms_config.get_client()

    try:
        msg = client.messages.create(
            body=message,
            from_=sms_config.from_phone_number,
            to=to
        )
        return msg.sid
    except TwilioRestException as e:
        print(f"Failed to send SMS: {e}")
        return None
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
        return None
