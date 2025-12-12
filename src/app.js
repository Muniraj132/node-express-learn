import { Router } from 'express';
import webRoutes from './routes/web.js';
import apiRoutes from './routes/api.js';

const router = Router();

router.use("/", webRoutes);
router.use("/api", apiRoutes);

export default router;
