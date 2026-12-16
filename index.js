<<<<<<< HEAD
require("dotenv").config();
const express = require("express");
const path = require("path");
const { validarHeadersJson } = require("./src/Middlewares/Segurancamiddlewares");
const Veiculoroutes = require("./src/Routes/Veiculoroutes");
const app = express();
const PORTA = process.env.PORT;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use("/api", validarHeadersJson);
app.use("/api", Veiculoroutes);
app.use((req, res) => {
    return res.status(404).json({ status: "Erro 404", mensagem: "Rota não encontrada na API."});
});

app.listen(PORTA, () => {
    console.log(`Servidor ativo em: http://localhost:${PORTA}`);
});
=======
require("dotenv").config();
const express = require("express");
const path = require("path");
const { validarHeadersJson } = require("./src/Middlewares/Segurancamiddlewares");
const Veiculoroutes = require("./src/Routes/Veiculoroutes");
const app = express();
const PORTA = process.env.PORT;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use("/api", validarHeadersJson);
app.use("/api", Veiculoroutes);
app.use((req, res) => {
    return res.status(404).json({ status: "Erro 404", mensagem: "Rota não encontrada na API."});
});

app.listen(PORTA, () => {
    console.log(`Servidor ativo em: http://localhost:${PORTA}`);
});
>>>>>>> 0a7dbd6b4096ccc76ac5b4135a58574bbdaca713
