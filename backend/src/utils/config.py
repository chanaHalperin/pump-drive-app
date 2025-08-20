import os
import tempfile

from dotenv import load_dotenv


load_dotenv()

class Config:
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL')
    SQLALCHEMY_TRACK_MODIFICATIONS = False

class JWTConfig:
    SECRET_KEY = os.getenv('JWT_SECRET_KEY')
    TOKEN_EXPIRATION_HOURS = 8

class MailConfig:
    MAIL_SERVER = os.getenv('MAIL_SERVER')
    MAIL_PORT = int(os.getenv('MAIL_PORT', 587))
    MAIL_USE_TLS = os.getenv('MAIL_USE_TLS', 'true').lower() in ('true', '1', 't')
    MAIL_USERNAME = os.getenv('MAIL_USERNAME')
    MAIL_PASSWORD = os.getenv('MAIL_PASSWORD')
    MAIL_DEFAULT_SENDER = os.getenv('MAIL_DEFAULT_SENDER')

class SMSConfig:
    ACCOUNT_SID = os.getenv('TEXTME_API_KEY')
    AUTH_TOKEN = os.getenv('TEXTME_AUTH_TOKEN')
    FROM_PHONE_NUMBER = os.getenv('TEXTME_PHONE_NUMBER')

class Paths:
    LOGS_PATH = os.getenv('LOGS_PATH') or os.path.join(tempfile.gettempdir(), 'logs')

class LogsParams:
    ERROR_LOG_FILE = os.path.join(Paths.LOGS_PATH, 'error.log')
    INFO_LOG_FILE = os.path.join(Paths.LOGS_PATH, 'info.log')
