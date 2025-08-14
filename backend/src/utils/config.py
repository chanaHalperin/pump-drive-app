import os

from dotenv import load_dotenv


load_dotenv()

class Config:
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL')
    SQLALCHEMY_TRACK_MODIFICATIONS = False

class Paths:
    LOGS_PATH = os.getenv('LOGS_PATH')

class LogsParams:
    ERROR_LOG_FILE = os.path.join(Paths.LOGS_PATH, 'error.log')
    INFO_LOG_FILE = 'info.log'
