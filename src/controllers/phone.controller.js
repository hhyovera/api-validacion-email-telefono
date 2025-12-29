const { validarTelefono } = require("../services/phoneValidator.service");

const validarTelefonoController = async (req, res) => {
    try {
        const { telefono } = req.body;

        if (!telefono) {
            return res.status(400).json({
                valido: false,
                mensaje: "Teléfono requerido"
            });
        }

        const resultado = await validarTelefono(telefono);
        res.json(resultado);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            valido: false,
            mensaje: "Error al validar teléfono"
        });
    }
};

module.exports = { validarTelefonoController };
