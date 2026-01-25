const { Client } = require('pg');
const express = require('express');
const bcrypt = require('bcrypt');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const client = new Client({
    user: 'mealtual_admin',
    password: 'temp',
    host: '127.0.0.1',
    port: 5432,
    database: 'mealtual'
})

// Enable CORS for all routes
app.use(cors({
    origin: ['http://localhost:3001', 'http://localhost:3000'],
    credentials: true
}));

app.use(express.json());

// Configure multer for image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = './uploads';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'order-' + uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Serve uploaded images statically
app.use('/uploads', express.static('uploads'));

// Authentication middleware
const authenticateToken = async (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
        const userId = authHeader;
        const result = await client.query(
            'SELECT id, username FROM app.user WHERE id = $1',
            [userId]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        req.user = result.rows[0];
        next();
    } catch (error) {
        console.error('Auth error:', error);
        return res.status(401).json({ error: 'Unauthorized' });
    }
};

app.post('/auth/register', async (req, res) => {
    try {
        let username = req.body.username;
        let password = req.body.password;

        if (username === undefined || password === undefined) {
            return res.status(400).json({ error: "Missing data!" });
        }

        // Check if username already exists
        const existingUser = await client.query(
            'SELECT id FROM app.user WHERE username = $1',
            [username]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({ error: "Username already exists" });
        }

        // Hash password before storing
        const hashedPassword = await bcrypt.hash(password, 10);

        const db_res = await client.query(
            'INSERT INTO app.user (username, password, role) VALUES ($1, $2, $3)',
            [username, hashedPassword, req.body.role || 'receiver']
        );

        res.status(200).send();
    } catch (error) {
        console.error('Register error:', error);
        return res.status(500).json({ error: "Unknown error" });
    }
});


app.post('/auth/login', async (req, res) => {
    try {
        let username = req.body.username;
        let password = req.body.password;

        if (username === undefined || password === undefined) {
            return res.status(400).json({ error: "Missing data!" });
        }

        const db_res = await client.query(
            'SELECT * FROM app.user WHERE username = $1',
            [username]
        );

        if (db_res.rowCount === 0) {
            return res.status(400).json({ error: "Invalid credentials" });
        }

        const user = db_res.rows[0];
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(400).json({ error: "Invalid credentials" });
        }

        return res.status(200).json({
            'auth_header': user.id
        });
    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({ error: "Unknown error" });
    }
})

app.post('/auth/logout', authenticateToken, async (req, res) => {
    try {
        return res.status(200).json({ message: 'Logout successful' });
    } catch (error) {
        console.error('Logout error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/user/me', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await client.query(
            'SELECT id, username, role FROM app.user WHERE id = $1',
            [userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        const user = result.rows[0];
        return res.status(200).json({
            id: user.id,
            username: user.username,
            role: user.role
        });
    } catch (error) {
        console.error('Get user error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/courses', async (req, res) => {
    try {
        const result = await client.query(
            'SELECT id, name, description FROM app.course ORDER BY id'
        );

        return res.status(200).json(result.rows);

    } catch (error) {
        console.error('Get courses error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/course/:id', async (req, res) => {
    try {
        const courseId = req.params.id;

        const result = await client.query(
            'SELECT id, name, description, html_text FROM app.course WHERE id = $1',
            [courseId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Course not found' });
        }

        const course = result.rows[0];
        return res.status(200).json({
            id: course.id,
            name: course.name,
            description: course.description,
            html_text: course.html_text
        });

    } catch (error) {
        console.error('Get course error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.post('/course/:id/complete', authenticateToken, async (req, res) => {
    try {
        const courseId = req.params.id;
        const userId = req.user.id;

        // Check if course exists
        const courseResult = await client.query(
            'SELECT id FROM app.course WHERE id = $1',
            [courseId]
        );

        if (courseResult.rows.length === 0) {
            return res.status(404).json({ error: 'Course not found' });
        }

        // Check if already completed
        const progressResult = await client.query(
            'SELECT id FROM app.course_progress WHERE user_id = $1 AND course_id = $2',
            [userId, courseId]
        );

        if (progressResult.rows.length > 0) {
            return res.status(200).json({ message: 'Course already completed' });
        }

        // Mark course as completed
        await client.query(
            'INSERT INTO app.course_progress (user_id, course_id, completed) VALUES ($1, $2, true)',
            [userId, courseId]
        );

        return res.status(200).json({ message: 'Course completed successfully' });

    } catch (error) {
        console.error('Complete course error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.post('/order/image', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image file provided' });
        }

        const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

        return res.status(200).json({ url: imageUrl });

    } catch (error) {
        console.error('Upload image error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.post('/order', authenticateToken, async (req, res) => {
    try {
        const { description, address, location, image_url } = req.body;
        const userId = req.user.id;

        if (!description || !address || !location || !image_url) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        if (!Array.isArray(location) || location.length !== 2) {
            return res.status(400).json({ error: 'Location must be an array [longitude, latitude]' });
        }

        const [lng, lat] = location;

        const result = await client.query(
            `INSERT INTO app.order (donator_id, description, address, donator_location_longitude, donator_location_latitude, image_url, status, open_time)
             VALUES ($1, $2, $3, $4, $5, $6, 'matching', NOW())
             RETURNING id`,
            [userId, description, address, lng, lat, image_url]
        );

        return res.status(200).json({ id: result.rows[0].id });

    } catch (error) {
        console.error('Create order error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.post('/order/claim', authenticateToken, async (req, res) => {
    try {
        const { location } = req.body;
        const userId = req.user.id;

        // Validate location
        if (!location || !Array.isArray(location) || location.length !== 2) {
            return res.status(400).json({
                error: 'Location must be an array [longitude, latitude]'
            });
        }

        const [receiverLng, receiverLat] = location;

        if (typeof receiverLng !== 'number' || typeof receiverLat !== 'number') {
            return res.status(400).json({
                error: 'Longitude and latitude must be numbers'
            });
        }

        // Check if user already has an active order
        const activeOrderCheck = await client.query(
            `SELECT id FROM app.order
             WHERE receiver_id = $1 AND status IN ('matching', 'pending')`,
            [userId]
        );

        if (activeOrderCheck.rows.length > 0) {
            return res.status(409).json({
                error: 'You already have an active order',
                order_id: activeOrderCheck.rows[0].id
            });
        }

        // Find available orders with status='matching' and receiver_id IS NULL
        const availableOrders = await client.query(
            `SELECT id, donator_id, description, address,
                    donator_location_longitude, donator_location_latitude,
                    image_url, open_time
             FROM app.order
             WHERE status = 'matching' AND receiver_id IS NULL
             ORDER BY open_time ASC`
        );

        if (availableOrders.rows.length === 0) {
            return res.status(404).json({ error: 'No available orders at this moment' });
        }

        // Calculate distance for each order and find the closest one
        let closestOrder = null;
        let minDistance = Infinity;

        for (const order of availableOrders.rows) {
            const donatorLng = order.donator_location_longitude;
            const donatorLat = order.donator_location_latitude;

            // Calculate Euclidean distance (simple approximation)
            const distance = Math.sqrt(
                Math.pow(donatorLng - receiverLng, 2) +
                Math.pow(donatorLat - receiverLat, 2)
            );

            if (distance < minDistance) {
                minDistance = distance;
                closestOrder = order;
            }
        }

        // Claim the closest order
        await client.query(
            `UPDATE app.order
             SET receiver_id = $1,
                 status = 'pending',
                 receiver_location_longitude = $2,
                 receiver_location_latitude = $3,
                 receiver_last_update = NOW()
             WHERE id = $4`,
            [userId, receiverLng, receiverLat, closestOrder.id]
        );

        // Return the matched order details
        const matchedOrder = {
            order_id: closestOrder.id,
            donator_id: closestOrder.donator_id,
            description: closestOrder.description,
            address: closestOrder.address,
            donator_location: [closestOrder.donator_location_longitude, closestOrder.donator_location_latitude],
            image_url: closestOrder.image_url,
            open_time: closestOrder.open_time,
            status: 'pending'
        };

        return res.status(200).json(matchedOrder);

    } catch (error) {
        console.error('Claim order error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/order/:id', authenticateToken, async (req, res) => {
    try {
        const orderId = req.params.id;
        const userId = req.user.id;

        const result = await client.query(
            `SELECT id, donator_id, receiver_id, description, status, address,
                    donator_location_longitude, donator_location_latitude,
                    receiver_location_longitude, receiver_location_latitude,
                    receiver_last_update, open_time, image_url as url
             FROM app.order WHERE id = $1`,
            [orderId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }

        const order = result.rows[0];

        // Verify user has access (either donator or receiver)
        if (order.donator_id !== userId && order.receiver_id !== userId) {
            return res.status(403).json({ error: 'Access denied' });
        }

        const response = {
            id: order.id,
            donator_id: order.donator_id,
            receiver_id: order.receiver_id,
            description: order.description,
            status: order.status,
            address: order.address,
            donator_location: order.donator_location_longitude && order.donator_location_latitude
                ? [order.donator_location_longitude, order.donator_location_latitude]
                : null,
            receiver_location: order.receiver_location_longitude && order.receiver_location_latitude
                ? [order.receiver_location_longitude, order.receiver_location_latitude]
                : null,
            receiver_last_update: order.receiver_last_update,
            open_time: order.open_time,
            url: order.url
        };

        return res.status(200).json(response);

    } catch (error) {
        console.error('Get order error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.post('/order/:id/receiver-location', authenticateToken, async (req, res) => {
    try {
        const orderId = req.params.id;
        const { location } = req.body;
        const userId = req.user.id;

        if (!location || !Array.isArray(location) || location.length !== 2) {
            return res.status(400).json({
                error: 'Location must be an array [longitude, latitude]'
            });
        }

        const [lng, lat] = location;

        if (typeof lng !== 'number' || typeof lat !== 'number') {
            return res.status(400).json({
                error: 'Longitude and latitude must be numbers'
            });
        }

        if (lng < -180 || lng > 180 || lat < -90 || lat > 90) {
            return res.status(400).json({
                error: 'Invalid coordinates. Longitude: -180 to 180, Latitude: -90 to 90'
            });
        }

        const orderResult = await client.query(
            'SELECT id, receiver_id FROM app.order WHERE id = $1 AND receiver_id = $2',
            [orderId, userId]
        );

        if (orderResult.rows.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }

        await client.query(
            `UPDATE app.order
             SET receiver_location_longitude = $1, 
                 receiver_location_latitude = $2,
                 receiver_last_update = NOW()
             WHERE id = $3`,
            [lng, lat, orderId]
        );

        return res.status(200).json({
            message: 'Receiver location updated successfully',
            order_id: orderId,
            location: { lng, lat }
        });

    } catch (error) {
        console.error('Update receiver location error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.post('/order/:id/complete', authenticateToken, async (req, res) => {
    try {
        const orderId = req.params.id;
        const userId = req.user.id;

        const orderResult = await client.query(
            `SELECT id, donator_id, receiver_id, status
             FROM app.order WHERE id = $1`,
            [orderId]
        );

        if (orderResult.rows.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }

        const order = orderResult.rows[0];

        if (order.donator_id !== userId && order.receiver_id !== userId) {
            return res.status(403).json({
                error: 'Only donator or receiver can complete the order'
            });
        }

        if (order.status === 'completed') {
            return res.status(400).json({
                error: 'Order is already completed'
            });
        }

        await client.query(
            `UPDATE app.order
             SET status = 'completed'
             WHERE id = $1`,
            [orderId]
        );

        return res.status(200).json({
            message: 'Order marked as completed',
            order_id: orderId,
            completed_by: userId,
            completed_at: new Date().toISOString()
        });

    } catch (error) {
        console.error('Complete order error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});


const server = app.listen(3000, () => {
    client.connect().then(() => { console.log('pg client is ready') });
    console.log('api server listening at port 3000');
})

server.on('close', () => {
    client.end().then(() => { console.log('pg client is closed') });
});

