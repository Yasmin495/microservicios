const express = require('express');
const axios = require('axios');
const app = express();

app.get('/pedidos', async (req, res) => {
    try {
        const respuesta = await axios.get('http://localhost:3001/usuarios');

        res.json({
            pedido: "Pedido #1",
            usuario: respuesta.data[0]
        });

    } catch (error) {
        res.status(500).json({ error: "Error al conectar con servicio de usuarios" });
    }
});

app.listen(3002, () => {
    console.log("Servicio de Pedidos corriendo en puerto 3002");
});