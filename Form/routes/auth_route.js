const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../db.js');

const router = express.Router();

router.post('/register', async(req, res) => {
  const { username, password, role, department } = req.body;

  if (!username || !password || !role || !department) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const query = 'INSERT INTO users (username, password, role, department) VALUES (?, ?, ?, ?)';

  db.query(query, [username, hashedPassword, role, department], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(201).json({ message: 'User registered successfully', result });
  });
});

router.post('/login', async (req,res) => {
    const { username, password } = req.body;

    db.query(
        'SELECT * FROM users WHERE username = ?', [username],
        async (err, results) => {
        if(results.length === 0) {
            return res.status(401).json({ error: 'Invalid username or password' });
        }

        const user = results[0];
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid username or password' });
        }
        res.status(200).json({ message: 'Login successful', user });

        const token = jwt.sing({
            id: user.id,
            username: user.username,
            role: user.role
        },
        'your_jwt_secret',
        { expiresIn: '1h' }
        );
    
    });
});

router.get('/profile', (req, res) => {
    res.status(200).json({ message: 'Profile fetched successfully', user: req.user });
}); 


module.exports = router;