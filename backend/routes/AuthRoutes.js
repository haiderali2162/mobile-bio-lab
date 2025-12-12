import express from 'express';
import { connToDb } from '../lib/db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { verifyToken } from '../middleware/VerifyToken.js';

// import { createServer } from 'http'
// import { Server } from 'socket.io'

const router = express.Router()

router.post('/register', async (req, res) => {
    const { username, password, email, fullname, role, profile_picture, user_bio, user_profession, is_verified } = req.body;

    console.log(username, password, email, fullname, role, profile_picture, user_profession, user_bio, is_verified);

    try {
        const db = await connToDb();
        const [rows] = await db.query(`SELECT * FROM users WHERE email = ?`, [email]);

        if (rows.length > 0) {
            return res.status(400).json({ message: "Email already exists" });
        } else {
            const hashedPassword = await bcrypt.hash(password, 10);

            await db.query(`INSERT INTO users (username, password, email, fullname, role, profile_picture, user_bio, user_profession, is_verified) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, [username, hashedPassword, email, fullname, role || 0, profile_picture || "", user_bio || "", user_profession || "", is_verified || 0]);

            res.status(200).json({ message: "Registration successful" });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
        console.log(err);
    }
});


router.post('/login', async (req, res) => {
    const { password, email } = req.body;

    console.log(password, email);

    try {
        const db = await connToDb();

        const [rows] = await db.query(`SELECT * FROM users WHERE email = ?`, [email]);

        const is_verified = rows[0].is_verified;

        if (is_verified === 0) {
            return res.status(401).json({ message: "Please verify your account first" });
        }

        if (rows.length === 0) {
            return res.status(404).json({ message: "Something went wrong" });
        }
        const isMatched = await bcrypt.compare(password, rows[0].password);


        if (!isMatched) {
            return res.status(401).json({ message: "wrong username or password" });
        }

        const token = jwt.sign({ id: rows[0].id, role: rows[0].role }, process.env.JWT_KEY, { expiresIn: '10h' });
        req.userId = rows[0].id;

        console.log("user id inside login is: ", req.userId);

        return res.status(201).json({ token: token, user: rows[0] });
    } catch (err) {
        res.status(500).json({ message: err.message });
        console.log(err);
    }
});

// const verifyToken = async (req, res, next) => {
//     try {
//         const token = req.headers['Authorization'].split(' ')[1];
//         if (!token) {
//             return res.status(401).json({ message: "Unauthorized" });
//         }
//         const decoded = jwt.verify(token, process.env.JWT_KEY);
//         req.userId = decoded.id;
//         next();
//     }
//     catch (err) {
//         res.status(500).json({ message: err.message });
//         console.log(err);
//     }
// }


router.get('/dashboard', verifyToken, async (req, res) => {
    try {
        const db = await connToDb();
        const [rows] = await db.query(`SELECT * FROM users WHERE id = ?`, [req.userId]);
        if (rows.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        req.user = rows[0];
        return res.status(201).json({ user: req.user });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
});


export default router