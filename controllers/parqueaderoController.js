const db = require("../data/database");


// INGRESO
const ingresoVehiculo = (req, res) => {

  const { placa } = req.body;

  db.parqueos.push({
    id: db.parqueos.length + 1,
    placa,
    horaIngreso: new Date(),
    estado: "activo",
  });

  res.json({
    message: "Ingreso registrado",
  });

};


// SALIDA
const salidaVehiculo = (req, res) => {

  const { placa } = req.body;

  const parqueo = db.parqueos.find(
    (p) =>
      p.placa === placa &&
      p.estado === "activo"
  );

  if (!parqueo) {

    return res.status(404).json({
      message: "Vehículo no encontrado",
    });

  }

  parqueo.horaSalida = new Date();
  parqueo.estado = "finalizado";

  res.json({
    message: "Salida registrada",
    parqueo,
  });

};


// LISTAR
const listarParqueos = (req, res) => {

  res.json(db.parqueos);

};


module.exports = {
  ingresoVehiculo,
  salidaVehiculo,
  listarParqueos,
};