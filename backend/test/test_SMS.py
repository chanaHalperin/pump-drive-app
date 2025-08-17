import os
import tempfile
import unittest
from unittest.mock import patch

from services import TextMeService


class MockTwilioClient:
    def __init__(self, success=True):
        self.success = success
        self.messages = self.MockMessages(self.success)

    class MockMessages:
        def __init__(self, success):
            self.success = success

        def create(self, **kwargs):
            if self.success:
                return type('obj', (object,), {'sid': 'SMS123'})()
            else:
                raise Exception('Authentication Error')


class TestSendSms(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        tmp_logs_dir = os.path.join(tempfile.gettempdir(), 'logs')
        os.makedirs(tmp_logs_dir, exist_ok=True)
        os.environ['ERROR_LOG_FILE'] = os.path.join(tmp_logs_dir, 'error.log')
        os.environ['INFO_LOG_FILE'] = os.path.join(tmp_logs_dir, 'info.log')

    @patch('services.TextMeService.get_twilio_client')
    def test_send_sms_success(self, mock_get_client):
        mock_get_client.return_value = MockTwilioClient(success=True)

        result = TextMeService.sendSms('to_phone_number', 'message_body')
        self.assertEqual(result, 'SMS123')

    @patch('services.TextMeService.get_twilio_client')
    def test_send_sms_failure(self, mock_get_client):
        mock_get_client.return_value = MockTwilioClient(success=False)

        result = TextMeService.sendSms('to_phone_number', 'message_body')
        self.assertIsNone(result)
