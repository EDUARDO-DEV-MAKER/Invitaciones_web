import { Router } from 'express';
import { getPaquetes, createPaquete } from '../controllers/paquetes.controller.js';

const router = Router();

router.get('/paquetes', getPaquetes);
router.post('/paquetes', createPaquete);

export default router;
