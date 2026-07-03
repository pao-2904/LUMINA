import { Router } from 'express';
import { generarGuion } from '../controllers/generarGuionesController';
import { validateGeneracionInput } from '../middlewares/validation';

const router = Router();

/**
 * @route POST /api/generar-guion
 * @desc Recibe un tema y tipo ("diapositiva" o "infografia"), inicializa una sesión,
 *       consulta la API de Gemini y retorna el guion generado para revisión.
 * @access Público
 */
router.post('/generar-guion', validateGeneracionInput, generarGuion);

export default router;
