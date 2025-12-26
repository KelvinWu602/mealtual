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

app.get('/', async (req,res)=>{
    const db_res = await client.query('SELECT * FROM app.Order;');

    res.status(200).json({
        message: JSON.stringify(db_res.rows)
    })
});



const server = app.listen(3000, ()=>{
    client.connect().then(()=>{console.log('pg client is ready')});
    console.log('api server listening at port 3000');
})

server.on('close',()=>{
    client.end().then(()=>{console.log('pg client is closed')});
});

