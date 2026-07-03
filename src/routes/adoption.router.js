import { Router } from 'express';
import { getAllAdoptions, insertAdoption, getAdoptionById} from '../controllers/adoption.controller.js'

const router = Router();

/**
 * @swagger
 * /adoptions:
 * get:
 *  summary: Obtener todas las adopciones
 *  description: Devuelve el listado completo de adopciones
 *  tags:
 *    - Adoptions
 *  responses:
 *    200:
 *      description: Lista de productos obtenida correctamente
 *        content:
 *          application/json:
 *            schema:
 *              $ref: '#/components/schemas/ProductsResponse'
 */
router.get('/adoptions', getAllAdoptions)
router.post('/adoptions', insertAdoption)
router.get('/adoptions/:id', getAdoptionById)

export default router;