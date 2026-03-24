const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

// Configuración EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servir archivos estáticos (CSS, Imágenes, JS de cliente)
app.use('/public', express.static(path.join(__dirname, 'public')));

const productos = [
        { id: 1, nombre: 'One Million', precio: 500000, descuento: '5%', imagen: '/public/img/perfume.webp', descripcion: 'Lorem ipsum dolor sit amet...', descripcionLarga: 'Notas frescas y picantes de cuero auténtico. Su aroma se hace notar desde el principio gracias a la fuerza de la menta y al dulzor de la mandarina. La canela pone su toque de intriga también. ¿El resultado? Un perfume distinguido y original que representa el espíritu del hombre y la pasión. Una fragancia refrescante y que llama la atención con sus toques de madera blanca, ámbar, cuero y pachulí.' },
        { id: 2, nombre: 'Invictus', precio: 450000, descuento: '10%', imagen: '/public/img/invictus.webp', descripcion: 'Fragancia fresca para hombres...', descripcionLarga: 'Invictus de Rabanne es una icónica línea de fragancias masculinas lanzada en 2013, caracterizada por su botella en forma de trofeo y aromas frescos, amaderados y marinos. Representa fuerza, energía y dinamismo, con notas principales de pomelo, notas marinas, laurel y madera de gaiac. Es un perfume versátil, ideal para el uso diario o eventos nocturnos.' },
        { id: 3, nombre: 'Bad Boy', precio: 520000, descuento: '15%', imagen: '/public/img/badboy.webp', descripcion: 'Una fragancia puritana y moderna...', descripcionLarga: 'Bad Boy de Carolina Herrera es una línea de fragancias masculinas audaces y modernas, reconocidas por su icónico frasco en forma de rayo. La fragancia original es una oriental especiada con notas de pimienta blanca, cacao y haba tonka, mientras que variantes como Le Parfum ofrecen un aroma intenso a cuero y cáñamo y Extreme aporta un toque más ardiente de vetiver y cacao.' }
    ];

app.get('/', (req, res) => {
    res.render('home', { productos });
});

app.get('/registrar', (req, res) => {
    res.render('registro');
});

app.get('/login', (req, res) => {
    res.render('login');
});

app.get('/detalle/:id', (req, res) => {

    // Capturamos el ID de la URL y lo convertimos a número
    const idBuscado = parseInt(req.params.id);

    // Filtramos el array para encontrar el producto exacto
    const productoEncontrado = productos.find(p => p.id === idBuscado);

    res.render('detalle', {producto: productoEncontrado})
})

app.listen(PORT, () => {
    console.log('Ejecutando en el puerto ' + PORT);
});