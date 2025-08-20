import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import mongoose from 'mongoose';
import messageRoutes from './routes/messageRoutes.js';
import userRoutes from './routes/userRoutes.js';
import cookieParser from 'cookie-parser';
import { app, server } from './socket/socket.js';
import path from 'path';


dotenv.config();

const PORT = process.env.PORT || 8000;
const __dirname = path.resolve();


//MongoDB Compass connection
mongoose.connect('mongodb://0.0.0.0:27017/chat_app')
    .then(() => console.log('MongoDB compass connected'))
    .catch(err => console.log(`Error: ${err}`));


//Middlewares
app.use(express.json());
app.use(cookieParser());

//Routes
app.use('/api/auth', authRoutes);
app.use('/api/message', messageRoutes);
app.use('/api/user', userRoutes);
app.use(express.static(path.join(__dirname, '/frontend/dist')));

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'dist', 'index.html'));
});
app.get('/', (req, res) => {
    res.send('Hello World!');
});

server.listen(PORT, () => {
    //connectToMongoDB();
    console.log(`Server is running on port localhost:${PORT}`);
});

