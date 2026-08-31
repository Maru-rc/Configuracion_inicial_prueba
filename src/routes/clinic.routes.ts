import { Router } from 'express';
import { createClinic, deleteClinic, getAllClinics, getClinicById, updateClinic } from '../controllers/clinic.controller';
import { adminMiddleware, authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     ClinicInput:
 *       type: object
 *       required:
 *         - nit
 *         - name
 *         - responsiblePerson
 *         - city
 *         - address
 *         - estaUsando
 *       properties:
 *         nit:
 *           type: string
 *           example: "900123456-7"
 *         name:
 *           type: string
 *           example: "Clinic San José"
 *         responsiblePerson:
 *           type: string
 *           example: "Dr. Ana Gómez"
 *         city:
 *           type: string
 *           example: "Bogotá"
 *         address:
 *           type: string
 *           example: "Cra 10 # 15-30"
 *         estaUsando:
 *           type: boolean
 *           example: true
 *
 * /api/clinicas:
 *   post:
 *     summary: Create a new clinic
 *     tags: [Clinicas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClinicInput'
 *     responses:
 *       201:
 *         description: Clinic created successfully
 *       400:
 *         description: Invalid data or duplicate NIT
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Admin access required
 *       500:
 *         description: Internal server error
 *   get:
 *     summary: List active clinics
 *     tags: [Clinicas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Active clinics list
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Admin access required
 *
 * /api/clinicas/{id}:
 *   get:
 *     summary: Get a clinic by ID
 *     tags: [Clinicas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Clinic found
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Clinic not found
 *   put:
 *     summary: Update a clinic
 *     tags: [Clinicas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClinicInput'
 *     responses:
 *       200:
 *         description: Clinic updated
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Clinic not found
 *   delete:
 *     summary: Deactivate a clinic without deleting it permanently
 *     tags: [Clinicas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Clinic deactivated successfully
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Clinic not found
 */
router.get('/', authMiddleware, adminMiddleware, getAllClinics);
router.get('/:id', authMiddleware, adminMiddleware, getClinicById);
router.post('/', authMiddleware, adminMiddleware, createClinic);
router.put('/:id', authMiddleware, adminMiddleware, updateClinic);
router.delete('/:id', authMiddleware, adminMiddleware, deleteClinic);

export default router;
