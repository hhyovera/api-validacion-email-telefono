const express = require("express");
const router = express.Router();
const { validarCorreo } = require("../controllers/email.controller");

const basicAuth = require("../middlewares/basicAuth.middleware");


/**
 * @swagger
 * /api/validar-email:
 *   post:
 *     summary: Validar correo electrónico
 *     description: Valida un correo electrónico usando un servicio externo
 *     tags:
 *       - Email
 *     security:
 *       - basicAuth: []   # 👈 AQUÍ
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: usuario@gmail.com
 *     responses:
 *       200:
 *         description: Resultado de la validación
 *       401:
 *         description: No autorizado
 *       500:
 *         description: Error del servidor o API externa
 */
router.post("/validar-email",basicAuth, validarCorreo);

module.exports = router;
