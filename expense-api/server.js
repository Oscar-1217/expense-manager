import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

// GET
app.get('/api/expenses', (req, res) => {
    const rows = db.prepare('SELECT * FROM expenses ORDER BY date DESC').all();
    res.json(rows);
});

// POST
// add a row
app.post('/api/expenses', (req, res) => {
    const { type, amount, category, method, date, note } = req.body;
    const result = db
        .prepare('INSERT INTO expenses (type, amount, category, method, date, note) VALUES (?, ?, ?, ?, ?, ?)')
        .run(type, amount, category, method, date, note);
    const created = db
        .prepare('SELECT * FROM expenses WHERE id = ?')
        .get(result.lastInsertRowid);
    res.status(201).json(created);
});

// DELETE
app.delete('/api/expenses/:id', (req, res) => {
    console.log('DELETE', req.params.id);
    const result = db.prepare('DELETE FROM expenses WHERE id = ?')
      .run(req.params.id);
    console.log('DELETED', result.change)
    res.status(204).end();
});


app.listen(3000, () => console.log('API running on http://localhost:3000'));