const { basicUser, basicPassword } = require("../config/env");

module.exports = (req, res, next) => {
    const auth = req.headers.authorization;

    if (!auth || !auth.startsWith("Basic ")) {
        res.setHeader("WWW-Authenticate", "Basic");
        return res.status(401).json({ message: "Autenticación requerida" });
    }

    const base64Credentials = auth.split(" ")[1];
    const credentials = Buffer.from(base64Credentials, "base64").toString("ascii");
    const [user, password] = credentials.split(":");

    if (user !== basicUser || password !== basicPassword) {
        return res.status(401).json({ message: "Credenciales inválidas" });
    }

    next();
};
