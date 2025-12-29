const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const privateRoutes = require("./routes/private.routes");
const emailRoutes = require("./routes/email.routes");
const phoneRoutes = require("./routes/phone.routes");


const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api", privateRoutes);
app.use("/api", emailRoutes);

app.use("/api", phoneRoutes);

module.exports = app;
