const jwt = require('jsonwebtoken');

function autenticacaoMiddleware(req, res, next) {

   const token = req.cookies.token;

   if (!token) {
        return res.status(401).json({message: "Acesso negado. Faça login primeiro."});
   }

   try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
   }

   catch (error) {
        return res.status(401).json({message: "Token inválido ou expirado"});
   }

   
}

module.exports = {autenticacaoMiddleware};