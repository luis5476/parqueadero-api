const express = require("express");

const router = express.Router();

const {
  registrarVehiculo,
  listarVehiculos,
} = require("../controllers/vehiculosController");


router.post("/", registrarVehiculo);

router.get("/", listarVehiculos);


module.exports = router;