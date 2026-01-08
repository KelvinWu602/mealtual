const {Client} = require('pg');
const express = require('express');
const app = express();
const client = new Client({
    user: 'mealtual_admin',
    password: 'temp',
    host: '127.0.0.1',
    port: 5432,
    database: 'mealtual'
})

// app.get('/', async (req,res)=>{
//     const db_res = await client.query('SELECT * FROM app.Order;');

//     res.status(200).json({
//         message: JSON.stringify(db_res.rows)
//     })
// });
let steven=0
app.use(express.json())
app.post('/auth/register',async (req,res)=>{
 console.log(req.body)
 let username=req.body.username;
 let password=req.body.password;
const db_res = await client.query(
    `INSERT INTO app.User (UserID, User_name, Password) VALUES (${steven}, '${username}', '${password}');`);
steven=steven+1
 res.status(200).send()   
})


app.post('/auth/login',async (req,res)=>{
    console.log(req.body)
    let username=req.body.username;
    let password=req.body.password;
    const db_res = await client.query(`SELECT * FROM app.user where user_name='${username}' and password='${password}';`);
if(db_res.rowCount==1){
    res.status(200).json({
'auth_header': username
})
        
    }
    else{
        res.status(400).send()
    }
    res.status(200).send()
})

app.get('/auth/logout', async (req, res) => {
    try {
        const { username } = req.body;
        if (!username) {
            return res.status(400).json({ error: 'Unauthorized', username: username });
        }
        
        return res.status(200).json({ message: 'Logout successful' });
    } catch (error) {
        return res.status(401).json({ error: 'Internal Server Error' });
    }
});

app.get('/courses', async (req, res) => {
    try {
      
        const result = await db.query(
            'SELECT UserID, User_name, description FROM courses ORDER BY UserID'
        );
        
        return res.status(200).json(result.rows);
        
    } catch (error) {
        console.error('Get courses error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/course/{id}', async (req, res) => {
    try {
        const courseId = req.params.id;
        
        
        
        const result = await db.query(
            'SELECT UserID, User_name, description, html_text FROM courses WHERE id = $1',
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
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});







app.get('/order/{id}', authenticateToken, async (req, res) => {
    try {
        const orderId = req.params.id;
        const userId = req.user.id;
        
        
        const result = await db.query(
            'SELECT UserID, donator_id, receiver_id, description FROM orders WHERE id = $1',
            [orderId]
        );
        
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }
        
        const order = result.rows[0];
        
        
        if (order.donator_id !== userId && order.receiver_id !== userId) {
            return res.status(403).json({ error: 'Access denied' });
        }
        
        
        return res.status(200).json({
            id: order.id,
            donator_id: order.donator_id,
            receiver_id: order.receiver_id,
            description: order.description
        });
        
    } catch (error) {
        console.error('Get order error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.post('/order/{id}/receiver-location', authenticateToken, async (req, res) => {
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
        
        
        const orderResult = await db.query(
            'SELECT UserID, receiver_id FROM orders WHERE id = $1',
            [orderId]
        );
        
        if (orderResult.rows.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }
        
        const order = orderResult.rows[0];
        
        
        if (order.receiver_id !== userId) {
            return res.status(403).json({ 
                error: 'Only the receiver can update location' 
            });
        }
        
        
        await db.query(
            `UPDATE orders 
             SET receiver_location = ST_SetSRID(ST_MakePoint($1, $2), 4326),
                 updated_at = NOW()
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

app.post('/order/{id}/complete', authenticateToken, async (req, res) => {
    try {
        const orderId = req.params.id;
        const userId = req.user.id;
        
        
        const orderResult = await db.query(
            `SELECT UserID, donator_id, receiver_id, status 
             FROM orders WHERE id = $1`,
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
        
        if (order.status !== 'in_progress') {
            return res.status(400).json({ 
                error: 'Order must be in progress to be completed' 
            });
        }
        
        
        await db.query(
            `UPDATE orders 
             SET status = 'completed',
                 completed_at = NOW(),
                 updated_at = NOW()
             WHERE id = $1`,
            [orderId]
        );
        
        
        await db.query(
            `INSERT INTO order_events 
             (order_id, UserID, event_type, created_at)
             VALUES ($1, $2, 'completed', NOW())`,
            [orderId, userId]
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




  





const server = app.listen(3000, ()=>{
    client.connect().then(()=>{console.log('pg client is ready')});
    console.log('api server listening at port 3000');
})

server.on('close',()=>{
    client.end().then(()=>{console.log('pg client is closed')});
});

