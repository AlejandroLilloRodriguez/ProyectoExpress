var express = require('express');
var router = express.Router();

/* Página principal (solo renderiza una vista estática) */
router.get('/', function(req, res, next) {
  res.render('index');
});

module.exports = router;
