import unittest
from unittest.mock import patch

import services.TextMeService as sms_service


class TestSendSms(unittest.TestCase):

    def setUp(self):
        sms_service.twilio_client = None

    @patch('services.TextMeService.Client')
    def test_send_sms_success(self, mock_twilio_client):
        mock_twilio_client.return_value.messages.create.return_value.sid = 'SMS123'

        result = sms_service.sendSms('to_phone_number', 'message_body')

        self.assertEqual(result, 'SMS123')

    @patch('services.TextMeService.Client')
    def test_send_sms_failure(self, mock_twilio_client):
        mock_twilio_client.return_value.messages.create.side_effect = Exception(
            'Authentication Error'
        )

        result = sms_service.sendSms('to_phone_number', 'message_body')
        self.assertIsNone(result)
