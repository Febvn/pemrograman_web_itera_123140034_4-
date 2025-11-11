# backend/app.py
from wsgiref.simple_server import make_server
from pyramid.config import Configurator
from pyramid.response import Response
from pyramid.view import view_config
from pyramid.events import NewResponse
import json
import uuid
from datetime import datetime
import sqlite3
import os
import bcrypt

# Database file
DB_FILE = 'student_grade_system.db'

def init_db():
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()

    # Create users table with password field
    c.execute('''CREATE TABLE IF NOT EXISTS users
                 (id TEXT PRIMARY KEY,
                  name TEXT,
                  email TEXT UNIQUE,
                  sub TEXT UNIQUE,
                  password TEXT,
                  picture TEXT,
                  created_at TEXT)''')

    # Create students table
    c.execute('''CREATE TABLE IF NOT EXISTS students
                 (id TEXT PRIMARY KEY,
                  user_id TEXT,
                  nama TEXT,
                  nilai_uts REAL,
                  nilai_uas REAL,
                  nilai_tugas REAL,
                  created_at TEXT,
                  updated_at TEXT,
                  FOREIGN KEY (user_id) REFERENCES users (id))''')

    conn.commit()
    conn.close()

def get_student_by_id(user_id, student_id):
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute("SELECT * FROM students WHERE user_id=? AND id=?", (user_id, student_id))
    row = c.fetchone()
    conn.close()
    if row:
        return {
            'id': row[0],
            'user_id': row[1],
            'nama': row[2],
            'nilai_uts': row[3],
            'nilai_uas': row[4],
            'nilai_tugas': row[5],
            'created_at': row[6],
            'updated_at': row[7]
        }
    return None

def get_all_students(user_id):
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute("SELECT * FROM students WHERE user_id=?", (user_id,))
    rows = c.fetchall()
    conn.close()
    return [{
        'id': row[0],
        'user_id': row[1],
        'nama': row[2],
        'nilai_uts': row[3],
        'nilai_uas': row[4],
        'nilai_tugas': row[5],
        'created_at': row[6],
        'updated_at': row[7]
    } for row in rows]

def add_student(user_id, student_data):
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    student_id = str(uuid.uuid4())
    created_at = datetime.now().isoformat()
    c.execute("INSERT INTO students VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
              (student_id, user_id, student_data['nama'], student_data['nilai_uts'],
               student_data['nilai_uas'], student_data['nilai_tugas'], created_at, None))
    conn.commit()
    conn.close()
    return student_id

def update_student(user_id, student_id, student_data):
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    updated_at = datetime.now().isoformat()
    c.execute("UPDATE students SET nama=?, nilai_uts=?, nilai_uas=?, nilai_tugas=?, updated_at=? WHERE user_id=? AND id=?",
              (student_data['nama'], student_data['nilai_uts'], student_data['nilai_uas'],
               student_data['nilai_tugas'], updated_at, user_id, student_id))
    conn.commit()
    conn.close()
    return c.rowcount > 0

def delete_student(user_id, student_id):
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute("DELETE FROM students WHERE user_id=? AND id=?", (user_id, student_id))
    conn.commit()
    conn.close()
    return c.rowcount > 0

def get_user_by_sub(sub):
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute("SELECT * FROM users WHERE sub=?", (sub,))
    row = c.fetchone()
    conn.close()
    if row:
        return {
            'id': row[0],
            'name': row[1],
            'email': row[2],
            'sub': row[3],
            'password': row[4],
            'picture': row[5],
            'created_at': row[6]
        }
    return None

def get_user_by_email(email):
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute("SELECT * FROM users WHERE email=?", (email,))
    row = c.fetchone()
    conn.close()
    if row:
        return {
            'id': row[0],
            'name': row[1],
            'email': row[2],
            'sub': row[3],
            'password': row[4],
            'picture': row[5],
            'created_at': row[6]
        }
    return None

def add_user(user_data):
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    user_id = str(uuid.uuid4())
    created_at = datetime.now().isoformat()
    c.execute("INSERT INTO users (id, name, email, sub, password, picture, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
              (user_id, user_data['name'], user_data['email'], user_data.get('sub'),
               user_data.get('password'), user_data.get('picture', ''), created_at))
    conn.commit()
    conn.close()
    return user_id

def hash_password(password):
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def check_password(password, hashed):
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

# Initialize database on startup
init_db()

def calculate_final_score(uts, uas, tugas):
    return 0.3 * uts + 0.4 * uas + 0.3 * tugas

def determine_grade(score):
    if score >= 80:
        return 'A'
    elif score >= 70:
        return 'B'
    elif score >= 60:
        return 'C'
    elif score >= 50:
        return 'D'
    else:
        return 'E'

def get_class_stats(user_id):
    students = get_all_students(user_id)
    if not students:
        return {
            'count': 0,
            'average': 0,
            'highest': None,
            'lowest': None
        }

    scores = [calculate_final_score(s['nilai_uts'], s['nilai_uas'], s['nilai_tugas']) for s in students]

    return {
        'count': len(students),
        'average': sum(scores) / len(scores) if scores else 0,
        'highest': max(scores) if scores else None,
        'lowest': min(scores) if scores else None
    }

@view_config(route_name='home', renderer='json')
def home_view(request):
    return {'message': 'Student Grade Management API'}

@view_config(route_name='students', request_method='GET', renderer='json')
def get_students(request):
    user_id = request.headers.get('User-Id')
    if not user_id:
        return Response(status=400, body=json.dumps({'error': 'User-Id header required'}).encode('utf-8'), content_type='application/json', charset='utf-8')

    students = get_all_students(user_id)
    for student in students:
        student['nilai_akhir'] = calculate_final_score(
            student['nilai_uts'],
            student['nilai_uas'],
            student['nilai_tugas']
        )
        student['grade'] = determine_grade(student['nilai_akhir'])
    return {'students': students}

@view_config(route_name='student', request_method='GET', renderer='json')
def get_student(request):
    user_id = request.headers.get('User-Id')
    if not user_id:
        return Response(status=400, body=json.dumps({'error': 'User-Id header required'}).encode('utf-8'), content_type='application/json', charset='utf-8')

    student_id = request.matchdict['id']
    student = get_student_by_id(user_id, student_id)
    if student:
        student['nilai_akhir'] = calculate_final_score(
            student['nilai_uts'],
            student['nilai_uas'],
            student['nilai_tugas']
        )
        student['grade'] = determine_grade(student['nilai_akhir'])

        return {'student': student}

    return Response(status=404, body=json.dumps({'error': 'Student not found'}).encode('utf-8'), content_type='application/json', charset='utf-8')

@view_config(route_name='students', request_method='POST', renderer='json')
def add_student_view(request):
    user_id = request.headers.get('User-Id')
    if not user_id:
        return Response(status=400, body=json.dumps({'error': 'User-Id header required'}).encode('utf-8'), content_type='application/json', charset='utf-8')

    try:
        student_data = request.json_body
        student_id = add_student(user_id, student_data)
        return {'id': student_id, 'message': 'Student added successfully'}
    except Exception as e:
        response = Response(status=400, body=json.dumps({'error': str(e)}).encode('utf-8'), content_type='application/json', charset='utf-8')
        response.headers.update([
            ('Access-Control-Allow-Origin', '*'),
            ('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS'),
            ('Access-Control-Allow-Headers', 'Content-Type, Authorization, User-Id'),
            ('Access-Control-Allow-Credentials', 'true')
        ])
        return response

@view_config(route_name='student', request_method='PUT', renderer='json')
def update_student_view(request):
    user_id = request.headers.get('User-Id')
    if not user_id:
        return Response(status=400, body=json.dumps({'error': 'User-Id header required'}).encode('utf-8'), content_type='application/json', charset='utf-8')

    try:
        student_id = request.matchdict['id']
        student_data = request.json_body
        if update_student(user_id, student_id, student_data):
            return {'message': 'Student updated successfully'}
        return Response(status=404, body=json.dumps({'error': 'Student not found'}).encode('utf-8'), content_type='application/json', charset='utf-8')
    except Exception as e:
        response = Response(status=400, body=json.dumps({'error': str(e)}), content_type='application/json', charset='utf-8')
        response.headers.update([
            ('Access-Control-Allow-Origin', '*'),
            ('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS'),
            ('Access-Control-Allow-Headers', 'Content-Type, Authorization, User-Id'),
            ('Access-Control-Allow-Credentials', 'true')
        ])
        return response

@view_config(route_name='student', request_method='DELETE', renderer='json')
def delete_student_view(request):
    user_id = request.headers.get('User-Id')
    if not user_id:
        return Response(status=400, body=json.dumps({'error': 'User-Id header required'}).encode('utf-8'), content_type='application/json', charset='utf-8')

    student_id = request.matchdict['id']
    if delete_student(user_id, student_id):
        return {'message': 'Student deleted successfully'}
    return Response(status=404, body=json.dumps({'error': 'Student not found'}).encode('utf-8'), content_type='application/json', charset='utf-8')

@view_config(route_name='stats', request_method='GET', renderer='json')
def get_stats(request):
    user_id = request.headers.get('User-Id')
    if not user_id:
        return Response(status=400, body=json.dumps({'error': 'User-Id header required'}).encode('utf-8'), content_type='application/json', charset='utf-8')

    stats = get_class_stats(user_id)
    grade_distribution = {'A': 0, 'B': 0, 'C': 0, 'D': 0, 'E': 0}

    students = get_all_students(user_id)
    for student in students:
        final_score = calculate_final_score(
            student['nilai_uts'],
            student['nilai_uas'],
            student['nilai_tugas']
        )
        grade = determine_grade(final_score)
        grade_distribution[grade] += 1

    stats['grade_distribution'] = grade_distribution
    return stats

@view_config(route_name='auth', request_method='POST', renderer='json')
def auth_view(request):
    try:
        user_data = request.json_body
        sub = user_data.get('sub')  # Google user ID

        if sub:
            # Google OAuth authentication
            existing_user = get_user_by_sub(sub)
            if existing_user:
                return {'id': existing_user['id'], 'message': 'Authentication successful'}
            else:
                user_id = add_user(user_data)
                return {'id': user_id, 'message': 'Authentication successful'}
        else:
            # Email/password authentication
            email = user_data.get('email')
            password = user_data.get('password')

            if not email or not password:
                return Response(status=400, body=json.dumps({'error': 'Email and password required'}).encode('utf-8'), content_type='application/json', charset='utf-8')

            user = get_user_by_email(email)
            if user and check_password(password, user['password']):
                return {'id': user['id'], 'message': 'Authentication successful'}
            else:
                return Response(status=401, body=json.dumps({'error': 'Invalid credentials'}).encode('utf-8'), content_type='application/json', charset='utf-8')
    except Exception as e:
        response = Response(status=400, body=json.dumps({'error': str(e)}), content_type='application/json', charset='utf-8')
        response.headers.update([
            ('Access-Control-Allow-Origin', '*'),
            ('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS'),
            ('Access-Control-Allow-Headers', 'Content-Type, Authorization, User-Id'),
            ('Access-Control-Allow-Credentials', 'true')
        ])
        return response

@view_config(route_name='register', request_method='POST', renderer='json')
def register_view(request):
    try:
        user_data = request.json_body
        name = user_data.get('name')
        email = user_data.get('email')
        password = user_data.get('password')

        if not name or not email or not password:
            return {'error': 'Name, email, and password are required'}

        if len(password) < 6:
            return {'error': 'Password must be at least 6 characters long'}

        # Check if user already exists
        existing_user = get_user_by_email(email)
        if existing_user:
            return {'error': 'User with this email already exists'}

        # Hash password and create user
        hashed_password = hash_password(password)
        user_data['password'] = hashed_password
        user_id = add_user(user_data)

        return {'id': user_id, 'name': name, 'email': email, 'picture': user_data.get('picture', ''), 'message': 'User registered successfully'}
    except Exception as e:
        return {'error': str(e)}

# Handle CORS preflight requests
@view_config(route_name='students', request_method='OPTIONS')
@view_config(route_name='student', request_method='OPTIONS')
@view_config(route_name='stats', request_method='OPTIONS')
@view_config(route_name='auth', request_method='OPTIONS')
@view_config(route_name='register', request_method='OPTIONS')
def options_view(request):
    response = Response(status=200)
    response.headers.update([
        ('Access-Control-Allow-Origin', '*'),
        ('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS'),
        ('Access-Control-Allow-Headers', 'Content-Type, Authorization, User-Id'),
        ('Access-Control-Max-Age', '3600')
    ])
    return response

def add_cors_headers(event):
    event.response.headers.update([
        ('Access-Control-Allow-Origin', '*'),
        ('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS'),
        ('Access-Control-Allow-Headers', 'Content-Type, Authorization, User-Id'),
        ('Access-Control-Allow-Credentials', 'true'),
        ('Cross-Origin-Opener-Policy', 'unsafe-none'),
        ('Cross-Origin-Embedder-Policy', 'unsafe-none')
    ])

def main():
    with Configurator() as config:
        config.add_route('home', '/')
        config.add_route('students', '/api/students')
        config.add_route('student', '/api/students/{id}')
        config.add_route('stats', '/api/stats')
        config.add_route('auth', '/api/auth')
        config.add_route('register', '/api/register')
        config.add_subscriber(add_cors_headers, NewResponse)
        config.scan()
        app = config.make_wsgi_app()
    server = make_server('0.0.0.0', 6543, app)
    print('Server running on http://localhost:6543')
    server.serve_forever()

if __name__ == '__main__':
    main()
