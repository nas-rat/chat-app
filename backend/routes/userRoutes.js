import protectRoute from '../middleware/protectRoute.js';
import { getUserForSidebar } from '../Controllers/userController.js';
import express from 'express';

const router = express.Router();

router.get('/',protectRoute,getUserForSidebar);

export default router;
    