const axios = require("axios");

const validarEmail = async (email) => {
  const url = "https://emailreputation.abstractapi.com/v1/";

  const response = await axios.get(url, {
    params: {
      api_key: process.env.ABSTRACT_EMAIL_API_KEY,
      email: email
    }
  });

  const data = response.data;
  const status = data.email_deliverability?.status;

  console.log(data)

  if (status === "deliverable") {
    return {
      valido: true,
      mensaje: "Email válido",
      datos: {
        email: data.email_address,
        score: data.email_quality?.score,
        proveedor: data.email_sender?.email_provider_name,
        dominio: data.email_domain?.domain,
        esCorporativo: !data.email_quality?.is_free_email,
        riesgo: data.email_risk?.address_risk_status,
        brechas: data.email_breaches?.total_breaches
      }
    };
  }

  if (status === "unknown") {
    return {
      valido: false,
      mensaje: "Email no verificable"
    };
  }

  return {
    valido: false,
    mensaje: "Email inválido"
  };
};

module.exports = { validarEmail };
