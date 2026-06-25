const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./sms.db');

db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS students(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS courses(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT
        )
    `);

});



app.get('/api/students', (req, res) => {
    db.all('SELECT * FROM students', (err, rows) => {
        res.json(rows);
    });
});

app.post('/api/students', (req, res) => {

    db.run(
        'INSERT INTO students(name,email) VALUES(?,?)',
        [req.body.name, req.body.email],
        function () {
            res.json({ id: this.lastID });
        }
    );

});

app.put('/api/students/:id', (req, res) => {

    db.run(
        'UPDATE students SET name=?, email=? WHERE id=?',
        [req.body.name, req.body.email, req.params.id],
        () => res.json({ success: true })
    );

});

app.delete('/api/students/:id', (req, res) => {

    db.run(
        'DELETE FROM students WHERE id=?',
        [req.params.id],
        () => res.json({ success: true })
    );

});



app.get('/api/courses', (req, res) => {

    db.all('SELECT * FROM courses', (err, rows) => {
        res.json(rows);
    });

});

app.post('/api/courses', (req, res) => {

    db.run(
        'INSERT INTO courses(name) VALUES(?)',
        [req.body.name],
        () => res.json({ success: true })
    );

});

app.put('/api/courses/:id', (req, res) => {

    db.run(
        'UPDATE courses SET name=? WHERE id=?',
        [req.body.name, req.params.id],
        () => res.json({ success: true })
    );

});

app.delete('/api/courses/:id', (req, res) => {

    db.run(
        'DELETE FROM courses WHERE id=?',
        [req.params.id],
        () => res.json({ success: true })
    );

});

app.listen(process.env.PORT || 3000, () => {
    console.log('Running on port 3000');
});
