import express from 'express';
import { connToDb } from '../lib/db.js';
import { verifyToken } from '../middleware/VerifyToken.js';

const collectionRouter = express.Router();





collectionRouter.post('/add', verifyToken, async (req, res) => {
    console.log('inside add post request of sampel collection form', req.body.bioDetails);
    const { sampletype, date, time, fieldcondition, sampleid, geolocation } = req.body.bioDetails;
    const userId = req.body.userId;
    // const data = req.body.bioDetails;

    console.log(sampletype, date, time, fieldcondition, sampleid, geolocation, `user is id ${userId}`);

    try {
        console.log('before db conn');
        const db = await connToDb();
        console.log('after db conn');

        // const userId = req.userId;
        console.log("user id inside sample form add is ", userId);

        await db.query(`INSERT INTO samples_table (sample_id, date, time, sample_type, geolocation, field_condition, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)`, [sampleid, date, time, sampletype, geolocation, fieldcondition, (userId ? userId : -1)]);
        // await db.query(`INSERT INTO sample_table (sample_id, date, time, sample_type, geolocation, field_condition, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)`, [data.sampleid, data.date, data.time, data.sampletype, data.geolocation, data.fieldcondition, -1]);
        res.status(200).json({ message: "Data submitted successfully" });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
        console.log(err);
    }

});


// Protected route using verifyToken middleware
collectionRouter.get("/getusersamples", verifyToken, async (req, res) => {
    try {
        const userId = req.userId;
        console.log("inside get user samples with user id: ", req.userId);

        if (!userId) {
            return res.status(401).json({ message: "Unauthorized to get user samples" });
        }

        console.log("before db connection");
        const db = await connToDb();
        console.log("after db connection successfully");

        if (!db) {
            return res.status(500).json({ message: "Database connection error" });
        }

        const [rows] = await db.query("SELECT * FROM samples_table WHERE user_id = ?", [userId]);
        res.json(rows);

    } catch (err) {
        console.log(err);
    }
});

collectionRouter.delete("/delete/:id", verifyToken, async (req, res) => {
    const { id } = req.params;
    await db.query("DELETE FROM samples WHERE id = ?", [id]);
    res.json({ message: "Sample deleted" });
});


// POST /api/reserve
collectionRouter.post('/reserve', verifyToken, async (req, res) => {

    const { reservationDate, is_completed } = req.body;
    const userId = req.userId;

    if (!reservationDate) {
        return res.status(400).json({ message: 'Reservation date is required' });
    }

    try {
        console.log('before db conn');
        const db = await connToDb();
        console.log('after db conn');

        if (!db) {
            return res.status(500).json({ message: 'Database connection error' });
        }

        const [existing] = await db.query('SELECT * FROM reservations WHERE reservation_date = ?', [reservationDate]);

        if (existing.length > 0) {
            console.log('Date already reserved');
            return res.status(409).json({ message: 'Date already reserved' });
        }

        await db.query('INSERT INTO reservations (user_id, reservation_date, is_completed) VALUES (?, ?, ?)',
            [userId, reservationDate, is_completed || 0]);
        res.status(201).json({ message: 'Reservation successful' });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});


// Get all reserved dates (open route or protect if needed)
collectionRouter.get('/reservations', async (req, res) => {
    try {
        const db = await connToDb();

        if (!db) {
            return res.status(500).json({ message: 'Database connection error' });
        }

        console.log('db conn successfull inside get reservations');

        const [results] = await db.query(
            'SELECT * FROM reservations ORDER BY reservation_date ASC'
        );
        res.status(200).json(results);
    } catch (err) {
        console.error('Error in /reservations:', err);
        res.status(500).json({ message: 'Server error' });
    }
});





export default collectionRouter