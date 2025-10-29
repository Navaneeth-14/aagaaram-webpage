# app.py
from flask import Flask, request, jsonify, session, redirect, send_from_directory, send_file
from flask_cors import CORS
from pymongo import MongoClient
from werkzeug.security import generate_password_hash, check_password_hash
from bson.objectid import ObjectId
import os
from datetime import datetime
import secrets
import traceback
from dotenv import load_dotenv
load_dotenv()


BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(__name__, static_folder=None)
app.secret_key = os.environ.get('SECRET_KEY', secrets.token_hex(32))

# Security-related cookie settings (enable SESSION_COOKIE_SECURE=True in production)
app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE='Lax',
    # SESSION_COOKIE_SECURE=True
)

# Enable CORS for frontend running on same host/port or different origin
CORS(app, supports_credentials=True)

# MongoDB connection
MONGO_URI = os.environ.get('MONGO_URI', 'mongodb://localhost:27017/')
client = MongoClient(MONGO_URI, tls=True, tlsAllowInvalidCertificates=True)
db = client['foodpal_db']

# Collections
users_collection = db['users']
drivers_collection = db['drivers']
volunteers_collection = db['volunteers']
admins_collection = db['admins']

USER_TYPES = {
    'user': users_collection,
    'driver': drivers_collection,
    'volunteer': volunteers_collection,
    'admin': admins_collection
}

# Static folders (recommend creating these folders without spaces)
STATIC_DIRS = {
    'login': os.path.join(BASE_DIR, 'login'),
    'user': os.path.join(BASE_DIR, 'user_page'),
    'driver': os.path.join(BASE_DIR, 'driver_page'),
    'volunteer': os.path.join(BASE_DIR, 'volunteer_page'),
    'admin': os.path.join(BASE_DIR, 'admin_page')
}

@app.route('/')
@app.route('/login')
def serve_login():
    return send_from_directory(STATIC_DIRS['login'], 'index.html')

@app.route('/register')
def serve_register():
    return send_from_directory(STATIC_DIRS['login'], 'index.html')

# Serve static assets for login
@app.route('/login/<path:filename>')
def login_static(filename):
    return send_from_directory(STATIC_DIRS['login'], filename)

# Serve script/css at root (so <script src="script.js"> works)
@app.route('/script.js')
def serve_script():
    return send_from_directory(STATIC_DIRS['login'], 'script.js')

@app.route('/styles.css')
def serve_styles():
    return send_from_directory(STATIC_DIRS['login'], 'styles.css')

# Generic static serves for dashboards (files must exist in their respective folders)
@app.route('/user-dashboard')
def user_dashboard():
    if 'user_id' not in session or session.get('user_type') not in ['user', 'admin']:
        return redirect('/')
    return send_from_directory(STATIC_DIRS['user'], 'index.html')

@app.route('/driver-dashboard')
def driver_dashboard():
    if 'user_id' not in session or session.get('user_type') != 'driver':
        return redirect('/')
    return send_from_directory(STATIC_DIRS['driver'], 'index.html')

@app.route('/volunteer-dashboard')
def volunteer_dashboard():
    if 'user_id' not in session or session.get('user_type') != 'volunteer':
        return redirect('/')
    return send_from_directory(STATIC_DIRS['volunteer'], 'index.html')

@app.route('/admin-dashboard')
def admin_dashboard():
    if 'user_id' not in session or session.get('user_type') != 'admin':
        return redirect('/')
    return send_from_directory(STATIC_DIRS['admin'], 'index.html')

@app.route('/<page_folder>/<path:filename>')
def serve_page_assets(page_folder, filename):
    folder_map = {
        'user_page': STATIC_DIRS['user'],
        'driver_page': STATIC_DIRS['driver'],
        'volunteer_page': STATIC_DIRS['volunteer'],
        'admin_page': STATIC_DIRS['admin'],
        'login': STATIC_DIRS['login']
    }
    folder = folder_map.get(page_folder)
    if folder:
        return send_from_directory(folder, filename)
    return ("Not found", 404)

# Helper: try find by email first, then by userId
def find_user_by_identifier(collection, identifier):
    user = collection.find_one({'email': identifier})
    if user:
        return user
    user = collection.find_one({'userId': identifier})
    return user

@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    required_fields = ['fullName', 'email', 'phone', 'password']
    for f in required_fields:
        if not data.get(f):
            return jsonify({'error': f'{f} is required'}), 400

    if users_collection.find_one({'email': data['email']}):
        return jsonify({'error': 'User with this email already exists'}), 400

    if len(data['password']) < 6:
        return jsonify({'error': 'Password must be at least 6 characters'}), 400

    user_doc = {
        'fullName': data['fullName'],
        'email': data['email'],
        'phone': data['phone'],
        'password': generate_password_hash(data['password']),
        'userType': 'user',
        'createdAt': datetime.utcnow(),
        'isActive': True
    }

    result = users_collection.insert_one(user_doc)
    if result.inserted_id:
        return jsonify({'message': 'Account created successfully!', 'userId': str(result.inserted_id)}), 201
    return jsonify({'error': 'Failed to create account'}), 500

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    user_type = data.get('userType', 'user')
    identifier = data.get('email')  # front-end uses same field for email or ID
    password = data.get('password')

    if not identifier or not password:
        return jsonify({'error': 'Email/ID and password are required'}), 400

    collection = USER_TYPES.get(user_type)
    if collection is None:
        return jsonify({'error': 'Invalid user type'}), 400

    user = find_user_by_identifier(collection, identifier)
    if not user:
        return jsonify({'error': 'Invalid credentials'}), 401

    if not user.get('password'):
        return jsonify({'error': 'Account has no password set'}), 401

    if not check_password_hash(user['password'], password):
        return jsonify({'error': 'Invalid credentials'}), 401

    if not user.get('isActive', True):
        return jsonify({'error': 'Account is deactivated'}), 403

    session['user_id'] = str(user.get('_id'))
    session['user_type'] = user_type
    session['user_email'] = user.get('email') or identifier

    response = {
        'message': f'Welcome back, {user.get("fullName", "User")}!',
        'userType': user_type,
        'redirectUrl': {
            'user': '/user-dashboard',
            'driver': '/driver-dashboard',
            'volunteer': '/volunteer-dashboard',
            'admin': '/admin-dashboard'
        }.get(user_type, '/dashboard')
    }
    return jsonify(response), 200

@app.route('/api/logout', methods=['POST'])
def logout():
    session.clear()
    return jsonify({'message': 'Logged out successfully'}), 200

@app.route('/api/check-auth', methods=['GET'])
def check_auth():
    if 'user_id' in session:
        return jsonify({
            'authenticated': True,
            'userType': session.get('user_type'),
            'userId': session.get('user_id')
        }), 200
    return jsonify({'authenticated': False}), 401

@app.route('/api/create-test-users', methods=['POST'])
def create_test_users():
    """
    Creates test users in the database if they don't exist.
    Returns the credentials of created users.
    """
    # Print MongoDB connection info for debugging
    print("MongoDB URI:", MONGO_URI)
    print("Database name:", db.name)

    # Test user documents
    test_docs = [
        ('drivers', {'userId': 'DRV001', 'fullName': 'Michael Johnson', 'password': generate_password_hash('driver123'), 'userType': 'driver', 'isActive': True, 'createdAt': datetime.utcnow()}),
        ('volunteers', {'userId': 'VOL001', 'fullName': 'David Smith', 'password': generate_password_hash('volunteer123'), 'userType': 'volunteer', 'isActive': True, 'createdAt': datetime.utcnow()}),
        ('admins', {'userId': 'ADM001', 'fullName': 'Admin User', 'password': generate_password_hash('admin123'), 'userType': 'admin', 'isActive': True, 'createdAt': datetime.utcnow()})
    ]

    created = {}
    try:
        # Insert driver if not exists
        if not drivers_collection.find_one({'userId': 'DRV001'}):
            result = drivers_collection.insert_one(test_docs[0][1])
            print("Inserted driver ID:", result.inserted_id)
            created['driver'] = {'id': 'DRV001', 'password': 'driver123'}

        # Insert volunteer if not exists
        if not volunteers_collection.find_one({'userId': 'VOL001'}):
            result = volunteers_collection.insert_one(test_docs[1][1])
            print("Inserted volunteer ID:", result.inserted_id)
            created['volunteer'] = {'id': 'VOL001', 'password': 'volunteer123'}

        # Insert admin if not exists
        if not admins_collection.find_one({'userId': 'ADM001'}):
            result = admins_collection.insert_one(test_docs[2][1])
            print("Inserted admin ID:", result.inserted_id)
            created['admin'] = {'id': 'ADM001', 'password': 'admin123'}

        return jsonify({'message': 'Test users processed', 'testCredentials': created}), 201

    except Exception as e:
        # Print full traceback for debugging
        print("Error creating test users:")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500


@app.errorhandler(Exception)
def handle_exception(e):
    traceback.print_exc()
    return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=int(os.environ.get('PORT', 5000)))
