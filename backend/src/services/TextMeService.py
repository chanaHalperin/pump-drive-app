import os
import logging
from twilio.base.exceptions import TwilioRestException

from src.config.config import SMSConfig

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def sendSms(to: str, message: str):
    sms_config = SMSConfig()
    client = sms_config.get_client()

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
