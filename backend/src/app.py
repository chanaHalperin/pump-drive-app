
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
import os
from dotenv import load_dotenv
from flask_mail import Mail
from config import Config
from routers.email_routes import register_routes


import logging
logging.basicConfig(level=logging.ERROR)

load_dotenv()

app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

app.config.from_object(Config)

db = SQLAlchemy(app)
mail = Mail(app)

register_routes(app, mail)

@app.route('/')
def index():
    return 'Server is running!'

if __name__ == '__main__':
    app.run(debug=True)
