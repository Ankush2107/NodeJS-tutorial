// HTTP Method
  /**
   * GET    ->      Read data
   * POST   ->      Create new data
   * PUT    ->      Update  (Replace whole)
   * PATCH  ->      Update  (Replace single data)
   * DELETE ->      Remove data
  */

// Status Codes
/**
 * 200: OK (success)
 * 201: Created 
 * 400: Bad request
 * 404: Page/resource not found
 * 500: Server error
 */

import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Create Upadte Read Delete: CRUD Operation
// 1. Create POST
app.post('/api/users', async (req, res) => {
    try {
        // Mongoose makes this easy .create() to save data directly.
        const newUSer = await User.create(req.body);
        res.status(201).json({ success: true, data: newUSer });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message })
    }
})

app.get('/api/users', async(req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({ success: true, count: users.length, data: users })
    } catch (error) {
        res.status(500).json({ success: false, error: error.message })
    }
})

app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`)
})

/**
 * username: ankush21new_db_user
 * password: QOPDQmKMoHKKovUD
 */