import sqlite3
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def init_db():
    conn = sqlite3.connect('lms.db')
    cursor = conn.cursor()
    cursor.execute('''CREATE TABLE IF NOT EXISTS courses 
                      (id INTEGER PRIMARY KEY, title TEXT, teacher TEXT)''')
    cursor.execute('''CREATE TABLE IF NOT EXISTS users 
                      (id INTEGER PRIMARY KEY, email TEXT UNIQUE, password TEXT, role TEXT)''')
    cursor.execute('''CREATE TABLE IF NOT EXISTS lectures 
                      (id INTEGER PRIMARY KEY, course_id INTEGER, title TEXT, content TEXT)''')
    # NEW: Enrollments Table
    cursor.execute('''CREATE TABLE IF NOT EXISTS enrollments 
                      (id INTEGER PRIMARY KEY, user_id INTEGER, course_id INTEGER)''')
    conn.commit()
    conn.close()

init_db()

# --- ROUTES ---

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.json
    try:
        conn = sqlite3.connect('lms.db')
        cursor = conn.cursor()
        cursor.execute("INSERT INTO users (email, password, role) VALUES (?, ?, ?)", 
                       (data['email'], data['password'], data['role']))
        conn.commit()
        conn.close()
        return jsonify({"message": "User created!"}), 201
    except:
        return jsonify({"error": "User exists"}), 400

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    conn = sqlite3.connect('lms.db')
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE email=? AND password=?", 
                   (data['email'], data['password']))
    user = cursor.fetchone()
    conn.close()
    if user:
        # UPDATED: Return ID as well
        return jsonify({"message": "Success", "role": user[3], "id": user[0]}), 200
    return jsonify({"error": "Invalid"}), 401

@app.route('/api/courses', methods=['GET', 'POST'])
def handle_courses():
    conn = sqlite3.connect('lms.db')
    cursor = conn.cursor()
    if request.method == 'GET':
        cursor.execute("SELECT * FROM courses")
        rows = cursor.fetchall()
        conn.close()
        return jsonify([{"id": r[0], "title": r[1], "teacher": r[2]} for r in rows])
    if request.method == 'POST':
        data = request.json
        cursor.execute("INSERT INTO courses (title, teacher) VALUES (?, ?)", 
                       (data['title'], data['teacher']))
        conn.commit()
        conn.close()
        return jsonify({"message": "Saved!"})

@app.route('/api/courses/<int:course_id>', methods=['GET'])
def get_course_details(course_id):
    conn = sqlite3.connect('lms.db')
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM courses WHERE id=?", (course_id,))
    course = cursor.fetchone()
    cursor.execute("SELECT * FROM lectures WHERE course_id=?", (course_id,))
    lectures = cursor.fetchall()
    conn.close()
    if course:
        return jsonify({
            "id": course[0], "title": course[1], "teacher": course[2],
            "lectures": [{"id": l[0], "title": l[2], "content": l[3]} for l in lectures]
        })
    return jsonify({"error": "Not found"}), 404

@app.route('/api/lectures', methods=['POST'])
def add_lecture():
    data = request.json
    conn = sqlite3.connect('lms.db')
    cursor = conn.cursor()
    cursor.execute("INSERT INTO lectures (course_id, title, content) VALUES (?, ?, ?)", 
                   (data['course_id'], data['title'], data['content']))
    conn.commit()
    conn.close()
    return jsonify({"message": "Lecture added!"})

# --- NEW ENROLLMENT ROUTES ---

# Enroll a user in a course
@app.route('/api/enroll', methods=['POST'])
def enroll():
    data = request.json
    conn = sqlite3.connect('lms.db')
    cursor = conn.cursor()
    # Check if already enrolled
    cursor.execute("SELECT * FROM enrollments WHERE user_id=? AND course_id=?", (data['user_id'], data['course_id']))
    if cursor.fetchone():
        conn.close()
        return jsonify({"message": "Already enrolled"}), 400
        
    cursor.execute("INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)", 
                   (data['user_id'], data['course_id']))
    conn.commit()
    conn.close()
    return jsonify({"message": "Enrolled successfully!"})

# Get ONLY courses a specific user is enrolled in
@app.route('/api/my-courses/<int:user_id>', methods=['GET'])
def get_my_courses(user_id):
    conn = sqlite3.connect('lms.db')
    cursor = conn.cursor()
    query = '''
        SELECT courses.id, courses.title, courses.teacher 
        FROM courses 
        JOIN enrollments ON courses.id = enrollments.course_id 
        WHERE enrollments.user_id = ?
    '''
    cursor.execute(query, (user_id,))
    rows = cursor.fetchall()
    conn.close()
    return jsonify([{"id": r[0], "title": r[1], "teacher": r[2]} for r in rows])

if __name__ == '__main__':
    app.run(debug=True, port=5000)