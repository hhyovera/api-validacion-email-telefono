const express = require("express");
const router = express.Router();
const { validarTelefonoController } = require("../controllers/phone.controller");
const basicAuth = require("../middlewares/basicAuth.middleware");
/**
 * @swagger
 * /api/validar-telefono:
 *   post:
 *     summary: Validar número telefónico
 *     description: Valida un número telefónico usando un servicio externo
 *     tags:
 *       - Teléfono
 *     security:
 *       - basicAuth: []   # 👈 AQUÍ
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - telefono
 *             properties:
 *               telefono:
 *                 type: string
 *                 example: "51949979681"
 *     responses:
 *       200:
 *         description: Resultado de la validación
 *       401:
 *         description: No autorizado
 *       500:
 *         description: Error del servidor
 */
router.post("/validar-telefono",basicAuth, validarTelefonoController);

module.exports = router;
