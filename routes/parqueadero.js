const express = require("express");

const router = express.Router();

const {
  ingresoVehiculo,
  salidaVehiculo,
  listarParqueos,
} = require("../controllers/parqueaderoController");


router.post("/ingreso", ingresoVehiculo);

router.post("/salida", salidaVehiculo);

router.get("/", listarParqueos);


module.exports = router;