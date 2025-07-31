import unittest
from unittest.mock import patch, MagicMock

from twilio.base.exceptions import TwilioRestException

from src.services.TextMeService import SMSConfig, sendSms

import os


class TestSMSModule(unittest.TestCase):

    print("API Key:", os.getenv('TEXTME_API_KEY'))
    print("Auth Token:", os.getenv('TEXTME_AUTH_TOKEN'))
    print("From Phone Number:", os.getenv('TEXTME_PHONE_NUMBER'))

    @patch('twilio.rest.Client')
    def test_send_sms_success(self, MockClient):
        mock_client_instance = MockClient.return_value
        mock_message_instance = MagicMock()
        mock_message_instance.sid = "SMS123"
        mock_client_instance.messages.create.return_value = mock_message_instance

        sms_config = SMSConfig()

        result = sendSms("+1234567890", "Hello, this is a test message.")

        self.assertEqual(result, "SMS123")
        mock_client_instance.messages.create.assert_called_once_with(
            body="Hello, this is a test message.",
            from_=sms_config.from_phone_number,
            to="+1234567890"
        )

    @patch('twilio.rest.Client')
    def test_send_sms_failure(self, MockClient):
        mock_client_instance = MockClient.return_value
        mock_client_instance.messages.create.side_effect = TwilioRestException("Failed to send", 400, None)

        result = sendSms("+1234567890", "Hello, this is a test message.")

        self.assertIsNone(result)

    @patch('twilio.rest.Client')
    def test_send_sms_unexpected_error(self, MockClient):
        mock_client_instance = MockClient.return_value
        mock_client_instance.messages.create.side_effect = Exception("Unexpected error")

        result = sendSms("+1234567890", "Hello, this is a test message.")

        self.assertIsNone(result)


if __name__ == '__main__':
    unittest.main()
