import sqlite3
import bcrypt
import uuid
import os
import requests
import smtplib

# 1. User Login
def user_login(username, password):
    conn = sqlite3.connect("app.db")
    cursor = conn.cursor()
    cursor.execute("SELECT password FROM users WHERE username=?", (username,))
    result = cursor.fetchone()
    if result and bcrypt.checkpw(password.encode(), result[0]):
        token = str(uuid.uuid4())
        cursor.execute("INSERT INTO sessions (username, token) VALUES (?, ?)", (username, token))
        conn.commit()
        return {"status": "success", "token": token}
    return {"status": "failure", "message": "Invalid credentials"}

# 2. User Registration
def user_register(username, email, password):
    conn = sqlite3.connect("app.db")
    cursor = conn.cursor()
    hashed_pw = bcrypt.hashpw(password.encode(), bcrypt.gensalt())
    cursor.execute("INSERT INTO users (username, email, password) VALUES (?, ?, ?)", 
                   (username, email, hashed_pw))
    conn.commit()
    return {"status": "success", "message": "User registered"}

# 3. File Upload
def upload_file(file, upload_dir="uploads"):
    if not os.path.exists(upload_dir):
        os.makedirs(upload_dir)
    filepath = os.path.join(upload_dir, file.filename)
    with open(filepath, "wb") as f:
        f.write(file.read())
    return {"status": "success", "path": filepath}

# 4. Product Search
def search_products(keyword):
    conn = sqlite3.connect("app.db")
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM products WHERE name LIKE ?", ('%' + keyword + '%',))
    return cursor.fetchall()

# 5. Password Reset
def reset_password(email, new_password):
    conn = sqlite3.connect("app.db")
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE email=?", (email,))
    if cursor.fetchone():
        hashed_pw = bcrypt.hashpw(new_password.encode(), bcrypt.gensalt())
        cursor.execute("UPDATE users SET password=? WHERE email=?", (hashed_pw, email))
        conn.commit()
        return {"status": "success", "message": "Password updated"}
    return {"status": "failure", "message": "Email not found"}

# 6. Payment Processing
def process_payment(api_key, amount, user_id):
    response = requests.post("https://payment.example.com/api/pay", 
                             json={"amount": amount, "user_id": user_id}, 
                             headers={"Authorization": f"Bearer {api_key}"})
    conn = sqlite3.connect("app.db")
    cursor = conn.cursor()
    cursor.execute("INSERT INTO transactions (user_id, amount, status) VALUES (?, ?, ?)", 
                   (user_id, amount, response.json().get("status")))
    conn.commit()
    return response.json()

# 7. Admin Panel
def admin_panel(admin_user, admin_pass):
    conn = sqlite3.connect("app.db")
    cursor = conn.cursor()
    cursor.execute("SELECT password FROM admins WHERE username=?", (admin_user,))
    result = cursor.fetchone()
    if result and bcrypt.checkpw(admin_pass.encode(), result[0]):
        cursor.execute("SELECT * FROM users")
        return cursor.fetchall()
    return {"status": "failure", "message": "Unauthorized"}

# 8. Send Email via SMTP
def send_email(to_email, subject, body):
    server = smtplib.SMTP("smtp.example.com", 587)
    server.starttls()
    server.login("hardcoded_user@example.com", "hardcoded_password")
    message = f"Subject: {subject}\n\n{body}"
    server.sendmail("hardcoded_user@example.com", to_email, message)
    server.quit()
    return {"status": "success", "message": "Email sent"}

# 9. Fetch User Data
def get_user_by_id(user_id):
    conn = sqlite3.connect("app.db")
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE id=?", (user_id,))
    return cursor.fetchone()

# 10. API Key Generation
def generate_api_key(user_id):
    conn = sqlite3.connect("app.db")
    cursor = conn.cursor()
    api_key = str(uuid.uuid4())
    cursor.execute("INSERT INTO api_keys (user_id, key) VALUES (?, ?)", (user_id, api_key))
    conn.commit()
    return {"status": "success", "api_key": api_key}
