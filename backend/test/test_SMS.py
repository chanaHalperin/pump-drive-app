import unittest
from unittest.mock import patch

from src.services.TextMeService import sendSms


class TestSendSms(unittest.TestCase):

    @patch('src.services.TextMeService.Client')
    def test_send_sms_success(self, mock_twilio_client):
        mock_twilio_client.return_value.messages.create.return_value.sid = 'SMS123'

        result = sendSms('to_phone_number', 'message_body')

        self.assertEqual(result, 'SMS123')

    @patch('src.services.TextMeService.Client')
    def test_send_sms_failure(self, mock_twilio_client):
        mock_twilio_client.return_value.messages.create.side_effect = Exception("Authentication Error")

        result = sendSms('to_phone_number', 'message_body')
        self.assertIsNone(result)


if __name__ == '__main__':
    unittest.main()
