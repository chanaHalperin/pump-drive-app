
from twilio.base.exceptions import TwilioRestException
from twilio.rest import Client

from utils.config import SMSConfig
from utils.logger import ERROR_LOGGER, INFO_LOGGER


twilio_client = None


def sendSms(to: str, message: str):
    client = get_twilio_client()

    try:
        msg = client.messages.create(
            body=message,
            from_=SMSConfig.FROM_PHONE_NUMBER,
            to=to
        )
        INFO_LOGGER.info(f'SMS sent successfully: {msg.sid}')
        return msg.sid
    except TwilioRestException as e:
        ERROR_LOGGER.error(f'Failed to send SMS: {e}')
        return None
    except Exception:
        ERROR_LOGGER.exception('An unexpected error occurred')
        return None


def get_twilio_client():
    global twilio_client
    if twilio_client is None:
        twilio_client = Client(SMSConfig.ACCOUNT_SID, SMSConfig.AUTH_TOKEN)
    return twilio_client
