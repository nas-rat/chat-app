import express from 'express';
import { sendMessage } from '../Controllers/messageController.js';
import  protectRoute  from '../middleware/protectRoute.js';
import { getMessage }   from '../Controllers/messageController.js';

const router = express.Router();

router.get('/:id', protectRoute ,getMessage);
router.post('/send/:id', protectRoute ,sendMessage);

export default router;