const express = require("express");
const router = express.Router();
const Veiculocontroller = require("../Controllers/Veiculocontroller");
const verificarContentType = require('./middlewares/segurancaMiddleware');
// Ativa o fiscal antes das rotas

router.get("/veiculo", Veiculocontroller.listar);
router.get("/veiculo/:id", Veiculocontroller.buscarPorId);
app.use("../api",verificarContentType);
// Suas rotas aqui embaixo
app.use("../api", Veiculoroutes);
module.exports = router;