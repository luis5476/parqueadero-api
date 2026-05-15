const express = require("express");

const router = express.Router();

const {
  register,
  login,
  listarUsuarios,
} = require("../controllers/usuariosController");


router.post("/register", register);

router.post("/login", login);

router.get("/", listarUsuarios);


module.exports = router;