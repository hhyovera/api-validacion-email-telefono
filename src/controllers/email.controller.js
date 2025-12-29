const { validarEmail } = require("../services/emailValidator.service");

const validarCorreo = async (req, res) => {
    try {
        const { email } = req.body;

        

        if (!email) {
            return res.status(400).json({
                valido: false,
                mensaje: "Email requerido"
            });
        }
 
        
        const resultado = await validarEmail(email);
        res.json(resultado);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            valido: false,
            mensaje: "Error al validar email"
        });
    }
};

module.exports = { validarCorreo };
