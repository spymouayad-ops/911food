from flask import Flask, render_template, request, redirect, url_for, session
import sqlite3

app = Flask(__name__)
app.secret_key = "911_food_secret_key_by_djebari"

# إنشاء قاعدة البيانات والجدول للطلبات إذا لم يكن موجوداً
def init_db():
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            food TEXT,
            quantity INTEGER,
            phone TEXT
        )
    ''')
    conn.commit()
    conn.close()

init_db()

# قائمة الأكلات العشوائية لكل صنف
menu_data = {
    "pizza": ["بيتزا مارغريتا", "بيتزا الفصول الأربعة", "بيتزا الدجاج", "بيتزا التونة", "بيتزا لحم مفروم", "بيتزا الخضار", "بيتزا كالفوني"],
    "burger": ["برجر كلاسيك", "برجر بالجبنة", "دبل برجر", "برجر دجاج مقرمش", "برجر فطر", "برجر حار 911", "برجر باربكيو"],
    "drinks": ["كوكاكولا", "عصير برتقال طازج", "ليموناد بالنعناع", "ماء معدني", "موهيتو فراولة", "شاي مثلج", "ميلك شيك شوكولاتة"],
    "tacos": ["طاكوس دجاج", "طاكوس لحم", "طاكوس ميكس", "طاكوس كوردون بلو", "طاكوس كاري", "طاكوس عملاق 911", "طاكوس نباتي"],
    "sweets": ["سوفليه شوكولاتة", "تشيز كيك", "تيراميسو", "براونيز مع الآيسكريم", "وافل نوتيلا", "بان كيك عسل", "سلطة فواكه"]
}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/menu')
def menu():
    return render_template('menu.html')

@app.route('/items/<category>')
def items(category):
    foods = menu_data.get(category, [])
    return render_template('items.html', category=category, foods=foods)

# استقبال الطلب وحفظه في قاعدة البيانات
@app.route('/submit_order', methods=['POST'])
def submit_order():
    name = request.form['name']
    food = request.form['food_item']
    quantity = request.form['quantity']
    phone = request.form['phone']
    
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()
    cursor.execute('INSERT INTO orders (name, food, quantity, phone) VALUES (?, ?, ?, ?)', (name, food, quantity, phone))
    conn.commit()
    conn.close()
    
    return "<h1>تم استلام طلبك بنجاح! شكراً لك.</h1><br><a href='/'>العودة للملح السيرفر الرئيسي</a>"

# لوحة تحكم المالك
@app.route('/admin', methods=['GET', 'POST'])
def admin():
    ADMIN_USER = "admin"
    ADMIN_PASS = "911food"
    
    error = None
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        if username == ADMIN_USER and password == ADMIN_PASS:
            session['logged_in'] = True
        else:
            error = "معلومات الدخول غير صحيحة!"
            
    orders = []
    if session.get('logged_in'):
        conn = sqlite3.connect('database.db')
        cursor = conn.cursor()
        cursor.execute('SELECT name, food, quantity, phone FROM orders')
        orders = cursor.fetchall()
        conn.close()
        
    return render_template('admin.html', logged_in=session.get('logged_in'), error=error, orders=orders)

@app.route('/admin/logout')
def admin_logout():
    session.pop('logged_in', None)
    return redirect(url_for('admin'))

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000)