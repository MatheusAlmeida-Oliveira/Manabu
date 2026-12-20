require('dotenv').config();
const app = require('./app');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor Manabu iniciado em http://localhost:${PORT}`);
});

console.log('JWT_SECRET configurado:', !!process.env.JWT_SECRET);