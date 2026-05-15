const rateLimit = require("express-rate-limit");

const limiter = rateLimit(
    {
    windowMs: 60 * 1000,
    max: 10,
    message: "Muitas requisições, tente mais tarde. Artur Alves RGM:2417606"
    }
);

// Linha adicionada para exportar a configuração
module.exports = limiter;