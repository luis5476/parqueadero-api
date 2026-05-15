const db = require("../data/database");


// REGISTRAR
const registrarVehiculo = (req, res) => {

  const {
    placa,
    marca,
    color,
    propietario,
  } = req.body;

  if (!placa || !marca || !color || !propietario) {

    return res.status(400).json({
      message: "Faltan datos",
    });

  }

  db.vehiculos.push({
    id: db.vehiculos.length + 1,
    placa,
    marca,
    color,
    propietario,
  });

  res.json({
    message: "Vehículo registrado",
  });

};


// LISTAR
const listarVehiculos = (req, res) => {

  res.json(db.vehiculos);

};


module.exports = {
  registrarVehiculo,
  listarVehiculos,
};