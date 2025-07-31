import os
import logging
from twilio.rest import Client
from twilio.base.exceptions import TwilioRestException
from src.config.config import sms_config

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

twilio_client = None


def get_twilio_client(sms_config=None):
    global twilio_client
    if twilio_client is None:
        sms_config = sms_config()
        twilio_client = Client(sms_config.account_sid, sms_config.auth_token)
    return twilio_client


def sendSms(to: str, message: str):
    client = get_twilio_client()

    try:
        msg = client.messages.create(
            body=message,
            from_=sms_config.from_phone_number,
            to=to
        )
        logger.info(f"SMS sent successfully: {msg.sid}")
        return msg.sid
    except TwilioRestException as e:
        logger.error(f"Failed to send SMS: {e}")
        return None
    except Exception as e:
        logger.exception("An unexpected error occurred")
        return None
