var express = require("express");
var router = express.Router();

var medidasController = require("../controllers/medidasController");

router.get("/listarQtds", function (req, res) {
    medidasController.listarQtds(req, res);
});

router.get("/listarMaiorGenero", function (req, res) {
    medidasController.listarMaiorGenero(req, res);
});

router.get("/listarAutores", function (req, res) {
    medidasController.listarAutores(req, res);
});

module.exports = router;