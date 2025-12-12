import express from 'express';
import { connToDb } from '../lib/db.js';
import { verifyToken } from '../middleware/VerifyToken.js';
import bcrypt from 'bcrypt';
// import multer from 'multer';
// import path from 'path';

// new route for admin
const adminRouter = express.Router();

// it will return all the users with their complete details
adminRouter.get('/users', verifyToken, async (req, res) => {
    // console.log("inside the get method of users of admin dashboard");
    if (req.userRole != 1) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    try {
        const db = await connToDb();
        const [rows] = await db.query('SELECT * FROM users');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// Create a new user from admin panel
adminRouter.post('/users', verifyToken, async (req, res) => {

    if (req.userRole !== 1) return res.status(401).json({ message: "Unauthorized" });

    try {
        const db = await connToDb();

        const { fullname, email, username, password, role } = req.body;

        const encryptedPass = await bcrypt.hash(password, 10);

        // const user = await db.query('INSERT INTO users (fullname, username, password, role, email) VALUES (?,?,?,?,?)',
        //     [fullname, username, encryptedPass, role, email]);

        const [user] = await db.execute(
            'INSERT INTO users (fullname, username, password, role, email) VALUES (?, ?, ?, ?, ?)',
            [fullname, username, encryptedPass, role, email]
        );
        res.status(201).json({ message: 'User created', user: user });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// Update user
adminRouter.put('/users/:id', verifyToken, async (req, res) => {
    if (req.userRole !== 1) return res.status(401).json({ message: "Unauthorized" });

    try {
        const db = await connToDb();

        if (!db) return res.status(500).json({ message: 'Database connection error' });

        const { id } = req.params;
        const { fullname, username, role, password } = req.body;
        const encryptedPass = await bcrypt.hash(password, 10);

        await db.query('UPDATE users SET fullname=?, username=?, role=? WHERE id=?',
            [fullname, username, role, id]);

        res.json({ message: 'User updated' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// Update user
adminRouter.put('/verify/user/:id', verifyToken, async (req, res) => {
    if (req.userRole !== 1) return res.status(401).json({ message: "Unauthorized" });

    try {
        const db = await connToDb();

        if (!db) return res.status(500).json({ message: 'Database connection error' });

        // use to get the parameters
        const { id } = req.params;
        // const { fullname, username, role, password } = req.body;
        // const encryptedPass = await bcrypt.hash(password, 10);

        await db.query('UPDATE users SET is_verified=? WHERE id=?',
            [1, id]);

        res.json({ message: 'User verified successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});




// Delete user
adminRouter.delete('/users/:id', verifyToken, async (req, res) => {
    if (req.userRole !== 1) return res.status(401).json({ message: "Unauthorized" });

    try {
        const db = await connToDb();

        if (!db) return res.status(500).json({ message: 'Database connection error' });

        const { id } = req.params;
        const user = await db.query('DELETE FROM users WHERE id=?', [id]);

        res.json({ message: 'User deleted', deletedUser: user });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// Get user sample counts
adminRouter.get('/analytics/samples-per-user', verifyToken, async (req, res) => {
    if (req.userRole !== 1) return res.status(401).json({ message: "Unauthorized" });

    try {
        const db = await connToDb();

        if (!db) return res.status(500).json({ message: 'Database connection error' });

        const [rows] = await db.query(`
            SELECT u.id, u.fullname, COUNT(s.id) as sampleCount
            FROM users u
            LEFT JOIN samples_table s ON s.user_id = u.id
            GROUP BY u.id`
        );

        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});



// Update sample entries
adminRouter.put('/samples/:id', verifyToken, async (req, res) => {
    if (req.userRole !== 1) return res.status(401).json({ message: "Unauthorized" });
    //retreive sample id
    const { id } = req.params;

    const { sample_type, date, time, field_condition, geolocation } = req.body;

    try {
        const db = await connToDb();

        if (!db) return res.status(500).json({ message: 'Database connection error' });

        await db.query(`
    UPDATE samples 
    SET sample_type=?, date=?, time=?, field_condition=?, geolocation=? 
    WHERE id=?`,
            [sample_type, date, time, field_condition, geolocation, id]);
        res.json({ message: 'Sample updated' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Admin: Update reservation date
adminRouter.put('/reservations/:id', verifyToken, async (req, res) => {
    if (req.userRole !== 1) return res.status(401).json({ message: "Unauthorized" });

    const { id } = req.params;
    const { reservationDate, userId } = req.body;

    try {
        const db = await connToDb();

        if (!db) return res.status(500).json({ message: 'Database connection error' });

        await db.query(`
    UPDATE reservations 
    SET reservation_date=?, user_id=? WHERE id=?`,
            [reservationDate, userId, id]);
        res.json({ message: 'Reservation updated' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});



// Admin: Update reservation completed status
adminRouter.put('/reservation/status/:id', verifyToken, async (req, res) => {
    if (req.userRole !== 1) return res.status(401).json({ message: "Unauthorized" });

    const { id } = req.params;
    const { is_completed } = req.body;

    try {
        const db = await connToDb();

        if (!db) return res.status(500).json({ message: 'Database connection error' });

        await db.query(`
    UPDATE reservations 
    SET is_completed=? WHERE id=?`,
            [is_completed, id]);
        res.json({ message: 'Reservation marked as completed' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});



adminRouter.get('/admindashboard', verifyToken, async (req, res) => {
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


// get user by id
adminRouter.get('/users/:id', verifyToken, async (req, res) => {
    if (req.userRole !== 1) return res.status(401).json({ message: 'Unauthorized' });

    try {
        const db = await connToDb();
        const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [req.params.id]);

        if (rows.length === 0) return res.status(404).json({ message: 'User not found' });

        res.status(200).json(rows[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// get reservation by id
adminRouter.get('/reservations/:id', verifyToken, async (req, res) => {
    if (req.userRole !== 1) return res.status(401).json({ message: 'Unauthorized' });

    try {
        const db = await connToDb();
        const [rows] = await db.query('SELECT * FROM reservations WHERE id = ?', [req.params.id]);

        if (rows.length === 0) return res.status(404).json({ message: 'Reservation not found' });

        res.status(200).json(rows[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});



adminRouter.get('/reservations', verifyToken, async (req, res) => {
    if (req.userRole !== 1) return res.status(401).json({ message: 'Unauthorized' });

    try {
        const db = await connToDb();
        const [rows] = await db.query('SELECT * FROM reservations');

        if (rows.length === 0) return res.status(404).json({ message: 'User not found' });

        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});



// Admin: Add sample type
// adminRouter.post('/sampletypes', verifyToken, async (req, res) => {
//     if (req.userRole !== 1) {
//         return res.status(401).json({ message: "Unauthorized" });
//     }

//     console.log("new type is: ", req.body.newType);
//     const { newType } = req.body;

//     try {
//         const db = await connToDb();
//         console.log("db is: ", db);

//         if (!db) {
//             return res.status(500).json({ message: 'Database connection error' });
//         }

//         const [existing] = await db.query('SELECT * FROM sample_types WHERE sample_type = ?', [newType]);

//         if (existing.length > 0) {
//             return res.status(409).json({ message: 'Sample type already exists' });
//         }

//         const result = await db.query('INSERT INTO sample_types (sample_type) VALUES (?)', [newType]);

//         if (!result) {
//             return res.status(500).json({ message: 'Failed to add sample type' });
//         }

//         res.status(201).json({ message: 'Sample type added' });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// });

adminRouter.post('/sampletypes', verifyToken, async (req, res) => {
    // Allow only admin role (1)
    if (req.userRole !== 1) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    try {
        const { newType } = req.body;

        if (!newType || newType.trim() === "") {
            return res.status(400).json({ message: "Sample type cannot be empty" });
        }

        const db = await connToDb();

        if (!db) {
            return res.status(500).json({ message: 'Database connection error' });
        }

        // Check if type already exists
        const [existingRows] = await db.query(
            'SELECT * FROM sample_types WHERE sample_type = ?',
            [newType.trim()]
        );

        if (existingRows.length > 0) {
            return res.status(409).json({ message: 'Sample type already exists' });
        }

        // Insert new type
        const [insertResult] = await db.query(
            'INSERT INTO sample_types (sample_type) VALUES (?)',
            [newType.trim()]
        );

        if (insertResult.affectedRows === 1) {
            return res.status(201).json({
                message: 'Sample type added successfully',
                id: insertResult.insertId
            });
        }

        return res.status(500).json({ message: 'Failed to add sample type' });

    } catch (err) {
        console.error("Error adding sample type:", err);
        res.status(500).json({ message: err.message });
    }
});



// Admin: Get all sample types
// adminRouter.get('/sampletypes', verifyToken, async (req, res) => {
//     if (req.userRole !== 1) return res.status(401).json({ message: "Unauthorized" });

//     try {
//         const db = await connToDb();

//         if (!db) return res.status(500).json({ message: 'Database connection error' });

//         const [rows] = await db.query('SELECT * FROM sample_types');

//         if (rows.length === 0) return res.status(404).json({ message: 'No sample types found' });

//         res.status(200).json(rows);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// });

// for admins only
// adminRouter.get('/sampletypes', verifyToken, async (req, res) => {
//     if (req.userRole !== 1) {
//         return res.status(401).json({ message: "Unauthorized" });
//     }

//     try {
//         const db = await connToDb();

//         if (!db) {
//             return res.status(500).json({ message: 'Database connection error' });
//         }

//         // Fetch sample types
//         const [rows] = await db.query('SELECT id, sample_type FROM sample_types ORDER BY id DESC');

//         // Return an empty array instead of 404 (easier for frontend)
//         return res.status(200).json({
//             message: "Sample types fetched successfully",
//             data: rows
//         });

//     } catch (err) {
//         console.error("Error fetching sample types:", err);
//         return res.status(500).json({ message: err.message });
//     }
// });

// for all users
adminRouter.get('/sampletypes', verifyToken, async (req, res) => {
    try {
        const db = await connToDb();

        if (!db) return res.status(500).json({ message: 'Database connection error' });

        const [rows] = await db.query('SELECT * FROM sample_types');

        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});



adminRouter.delete('/sampletypes/:id', verifyToken, async (req, res) => {
    if (req.userRole !== 1) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    const { id } = req.params;

    try {
        const db = await connToDb();

        if (!db) return res.status(500).json({ message: 'Database connection error' });

        // Check if exists
        const [existing] = await db.query('SELECT * FROM sample_types WHERE id = ?', [id]);

        if (existing.length === 0) {
            return res.status(404).json({ message: 'Sample type not found' });
        }

        // Delete
        await db.query('DELETE FROM sample_types WHERE id = ?', [id]);

        res.status(200).json({ message: 'Sample type deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});




export default adminRouter