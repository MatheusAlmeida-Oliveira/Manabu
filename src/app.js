const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');

const testRouter = require('./routes/testRoutes');
const autenticacaoRouter = require('./routes/autenticacaoRoutes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, '../public')));

app.use('/api/test', testRouter);
app.use('/api/auth', autenticacaoRouter);

module.exports = app;