const db = require("../data/database");


// REGISTRO
const register = (req, res) => {

  const { username, password, role } = req.body;

  if (!username || !password || !role) {

    return res.status(400).json({
      message: "Faltan datos",
    });

  }

  const existe = db.usuarios.find(
    (u) => u.username === username
  );

  if (existe) {

    return res.status(400).json({
      message: "Usuario ya existe",
    });

  }

  db.usuarios.push({
    id: db.usuarios.length + 1,
    username,
    password,
    role,
  });

  res.json({
    message: "Usuario registrado",
  });

};


// LOGIN
const login = (req, res) => {

  const { username, password } = req.body;

  const usuario = db.usuarios.find(
    (u) =>
      u.username === username &&
      u.password === password
  );

  if (!usuario) {

    return res.status(401).json({
      message: "Credenciales incorrectas",
    });

  }

  res.json({
    message: "Login exitoso",
    usuario,
  });

};


// LISTAR
const listarUsuarios = (req, res) => {

  res.json(db.usuarios);

};


module.exports = {
  register,
  login,
  listarUsuarios,
};