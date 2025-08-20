import express from 'express';
import { login, logout, signup } from '../Controllers/controllerAuth.js';
import User from '../models/user.modal.js';

const router = express.Router();

router.post('/login', login);

router.post('/signup', signup);

router.post('/logout', logout);

//just for testing

router.post('/test', async (req, res) => {

    console.log(req.body);
    const { body } = req;

    const newUser = new User(body);
    try {
        await newUser.save();
        res.status(200).json(newUser);
    } catch (error) {
        res.status(500).json(error);
    }
});

router.get('/', (req, res) => {
    res.send('Hello World!');
});

export default router;