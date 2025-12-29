const express = require("express");
const router = express.Router();
const basicAuth = require("../middlewares/basicAuth.middleware");

router.get("/perfil", basicAuth, (req, res) => {
    res.json({
        message: "Acceso autorizado",
        usuario: "admin"
    });
});

module.exports = router;
