const express = require('express');
const app = express();

// Render asigna el puerto dinámicamente mediante la variable de entorno PORT
const PORT = process.env.PORT || 3000;

// Ruta principal que devuelve el mensaje requerido
app.get('/', (req, res) => {
  res.status(200).json({
    mensaje: 'Hola Mundo desde DevOps CI/CD con GitHub Actions, Docker y Render!',
    estado: 'OK'
  });
});

// Evitamos iniciar el servidor si el archivo es importado por Jest para pruebas
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
  });
}

module.exports = app;