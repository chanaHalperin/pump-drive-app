from flask import Flask
from flask_sqlalchemy import SQLAlchemy
import os
from dotenv import load_dotenv
from logger.logger_manager import setup_logging

load_dotenv()

app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

@app.route('/')
def index():
    return 'Server is running!'

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
    info_logger, error_logger = setup_logging()
    info_logger.info("info logger")
    error_logger.error("error logger")