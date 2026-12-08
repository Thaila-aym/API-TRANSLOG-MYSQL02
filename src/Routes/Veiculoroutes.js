const express = require("express");
const router = express.Router();
const Veiculocontroller = require("../Controllers/Veiculocontroller");

router.get("/veiculo", Veiculocontroller.listar);
router.get("/veiculo/:id", Veiculocontroller.buscarPorId);

module.exports = router;