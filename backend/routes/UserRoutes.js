import express from 'express';
import { connToDb } from '../lib/db.js';
import { verifyToken } from '../middleware/VerifyToken.js';
import multer from 'multer';
import path from 'path';

const userRouter = express.Router();

// File upload config
const storage = multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

userRouter.get('/profile', verifyToken, async (req, res) => {
    console.log("inside the get method of profile");
    const userId = req.userId;
    console.log("user id inside get of profile is: ", userId);

    try {
        const db = await connToDb();
        if (!db) return res.status(500).json({ message: 'Database connection error' });
        console.log("db conn successfull inside get profile", db);

        const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [userId]);

        if (rows.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        } else {
            res.json(rows[0]);
        }

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


userRouter.put('/profile', verifyToken, upload.single('profile_picture'), async (req, res) => {
    const userId = req.userId;
    console.log('logged in user id inside put of profile', userId);

    const { fullname, username, user_profession, user_bio } = req.body;
    const profile_picture = req.file?.filename;

    const updateFields = { fullname, username, user_profession, user_bio };
    if (profile_picture) updateFields.profile_picture = profile_picture;

    try {
        const db = await connToDb();

        if (!db) return res.status(500).json({ message: 'Database connection error' });

        await db.query('UPDATE users SET ? WHERE id = ?', [updateFields, userId], (err) => {
            if (err) return res.status(500).json({ message: 'Update failed' });
            res.json({ message: 'Profile updated successfully' });
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});



export default userRouter