const axios = require("axios");

const validarTelefono = async (telefono) => {
    const url = "https://phoneintelligence.abstractapi.com/v1/";

    const response = await axios.get(url, {
        params: {
            api_key: process.env.ABSTRACT_TELEFONO_API_KEY, // "2aaa55fa374047ebaeae29e8c6c2cbd9" , // "2aaa55fa374047ebaeae29e8c6c2cbd9",
            phone: telefono
        }
    });

    const data = response.data;

    // Validación principal
    if (data.phone_validation?.is_valid === true) {
        return {
            valido: true,
            tipo: data.phone_carrier?.line_type || null, // mobile | landline
            operador: data.phone_carrier?.name || null,
            pais: data.phone_location?.country_name || null,
            codigoPais: data.phone_location?.country_code || null,
            voip: data.phone_validation?.is_voip,
            estadoLinea: data.phone_validation?.line_status
        };
    }

    return {
        valido: false,
        mensaje: "Teléfono inválido"
    };
};

module.exports = { validarTelefono };
