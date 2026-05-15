const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// IMPORTAR RUTAS
const usuariosRoutes = require("./routes/usuarios");
const vehiculosRoutes = require("./routes/vehiculos");
const parqueaderoRoutes = require("./routes/parqueadero");


// USAR RUTAS
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/vehiculos", vehiculosRoutes);
app.use("/api/parqueadero", parqueaderoRoutes);


// RUTA PRINCIPAL
app.get("/", (req, res) => {

  res.send("🚗 API Parqueadero funcionando");

});


// SERVIDOR
app.listen(4000, () => {

  console.log("🚀 Servidor corriendo en puerto 4000");

});