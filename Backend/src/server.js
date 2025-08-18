import express from 'express';
import dotenv from 'dotenv';
import authroutes from './routes/auth.routes.js'
import { connectDb } from './lib/db.js';


dotenv.config();


const app =express();
const PORT=process.env.PORT||5000;

app.use('/api/auth',authroutes)


app.listen(PORT,()=>{
    console.log (`running on port ${PORT}`)
    connectDb();
})