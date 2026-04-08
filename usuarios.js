const express = require('express');
const app = express();

app.get('/usuarios', (req, res) => {
    res.json([
        { id: 1, nombre: "Ana" },
        { id: 2, nombre: "Carlos" }
    ]);
});

app.listen(3001, () => {
    console.log("Servicio de Usuarios corriendo en puerto 3001");
});