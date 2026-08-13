<<<<<<< HEAD
import express from "express";
import cors from "cors";
import "dotenv/config";
import bodyParser from "body-parser";

const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =======================================
// Ruta principal
// =======================================
app.get("/", (req, res) => {
    res.send("Hola ficha 3407184, estamos aprendiendo Express en el SENA");
});

// =======================================
// Listado de productos
// =======================================
app.get("/productos", (req, res) => {
    res.send(`
        <h1>Listado de productos</h1>
        <ol>
            <li>Televisor</li>
            <li>Celular</li>
            <li>Impresora</li>
        </ol>
    `);
});

// =======================================
// EJERCICIO 1
// Ruta: /saludo/:nombre
// =======================================
app.get("/saludo/:nombre", (req, res) => {

    const { nombre } = req.params;

    if (nombre.length < 3) {
        return res.status(400).json({
            error: "El nombre debe tener mínimo 3 letras."
        });
    }

    res.send(`Hola ${nombre}, bienvenido`);

});

// =======================================
// EJERCICIO 2
// Ruta: /productos/:nombre
// =======================================
app.get("/productos/:nombre", (req, res) => {

    const { nombre } = req.params;

    const producto = {
        id: 1,
        nombre: nombre,
        cantidadStock: 30,
        precioUnitario: 2500000,
        categoria: "Tecnología"
    };

    res.json(producto);

});

// =======================================
// EJERCICIO 3
// Ruta: /productos/:categoria/:id
// =======================================
app.get("/productos/:categoria/:id", (req, res) => {

    const { categoria, id } = req.params;

    res.json({
        producto: id,
        categoria: categoria,
        servidor: "Servidor Express ADSO"
    });

});

// =======================================
// EJERCICIO 4
// Ruta: /usuarios/:id/posts?orden=asc
// =======================================
app.get("/usuarios/:id/posts", (req, res) => {

    const { id } = req.params;
    const { orden } = req.query;

    let publicaciones = [
        {
            id: 1,
            titulo: "Mi primera publicación"
        },
        {
            id: 2,
            titulo: "Aprendiendo Express"
        },
        {
            id: 3,
            titulo: "Uso de parámetros"
        }
    ];

    if (orden === "desc") {
        publicaciones.reverse();
    }

    res.json({
        usuario: id,
        orden: orden || "asc",
        publicaciones
    });

});

// =======================================
// Ruta de ejemplo
// =======================================
app.get("/aprendices/:nombre", (req, res) => {

    const { nombre } = req.params;

    res.json({
        nombre: nombre,
        stock: 5,
        categoria: "Tecnología"
    });

});

// =======================================
// Iniciar servidor
// =======================================
app.listen(port, () => {
    console.log(`Servidor funcionando en el puerto ${port}`);
=======
const express = require('express');  
const app = express();  
const port = 3000; 

app.use(express.json());

const listaAprendices = [
    { nombre: "Oscar Andrés", edad: 19, correo: "oscar@example.com", imgPerfil: "https://x.com/La_Tmb_/status/1625196711143477256" },
    { nombre: "Juan David", edad: 20, correo: "juan@example.com", imgPerfil: "https://www.amazon.com.mx/Quinten-Massys-duquesa-laminado-pulgadas/dp/B0DQYK4WZ1" },
    { nombre: "Camilo", edad: 21, correo: "camilo@example.com", imgPerfil: "https://unsplash.com/es/s/fotos/gente-fea" }
];

app.get("/", function(req, res) {
    res.send("Hola, estamos aprendiendo express con la ficha 3407184"); 
});  

// Agrega esta ruta para responder a GET /api/aprendices
app.get("/api/aprendices", function(req, res) {
    res.json(listaAprendices);
});

app.get("/api/aprendices/:nombre", function(req, res) {
    const nombreRecibido = req.params.nombre.toLowerCase();

    const datosAprendiz = listaAprendices.filter(aprendiz => 
        aprendiz.nombre.toLowerCase().includes(nombreRecibido)
    );
    if (datosAprendiz.length > 0) {
        res.json({ busqueda: req.params.nombre, resultados: datosAprendiz });
    } else {
        res.status(404).json({ error: "Aprendiz no encontrado" });
    }
});

app.post("/api/aprendices", function(req, res) {
    const nuevoAprendiz = req.body;
    // 1. PRIMERO: Validar el nombre
    if (!nuevoAprendiz.nombre || nuevoAprendiz.nombre.length < 3) {
        return res.status(400).json({ error: "El nombre debe tener mínimo 3 letras." });
    }
    // 2. SEGUNDO: Validar el correo
    if (!nuevoAprendiz.correo || !nuevoAprendiz.correo.includes("@")) {
        return res.status(400).json({ error: "El correo no es válido." });
    }
    listaAprendices.push(nuevoAprendiz);
    return res.status(201).json({ mensaje: "Aprendiz creado con éxito", Datos: nuevoAprendiz });
});

app.listen(port, function() { 
    console.log(`SERVIDOR: http://localhost:${port}`); 
>>>>>>> 64755f9
});