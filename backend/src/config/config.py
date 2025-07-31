import os
from dotenv import load_dotenv
from twilio.rest import Client

load_dotenv()


class Config:
    SQLALCHEMY_DATABASE_URI = 'your_database_uri_here'  
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    
class SMSConfig:
    def __init__(self):
        self.account_sid = os.getenv('TEXTME_API_KEY')
        self.auth_token = os.getenv('TEXTME_AUTH_TOKEN')
        self.from_phone_number = os.getenv('TEXTME_PHONE_NUMBER')

    def get_client(self):
        return Client(self.account_sid, self.auth_token)


