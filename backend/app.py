from flask import Flask
from flask_cors import CORS
from config import Config
from database import init_db
from routes import api
import os

app = Flask(__name__)
app.config.from_object(Config)

os.makedirs(Config.UPLOAD_FOLDER, exist_ok=True)
os.makedirs(os.path.join(Config.EXPORT_FOLDER, 'pdf'), exist_ok=True)
os.makedirs(os.path.join(Config.EXPORT_FOLDER, 'excel'), exist_ok=True)
os.makedirs(os.path.join(os.path.dirname(__file__), '..', 'database'), exist_ok=True)

CORS(app)
init_db(app)

app.register_blueprint(api)

if __name__ == '__main__':
    app.run(debug=True, port=5000)