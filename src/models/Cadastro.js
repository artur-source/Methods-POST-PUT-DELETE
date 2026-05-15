const mongoose = require('mongoose');

const cadastroSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: true,
            trim: true,
        },
        curso: {
            type: String,
            required: true,
            trim: true,
        },
        semestre: {
            type: Number,
            min: 1,
            max: 10,
        }
    },
    {
        versionKey: false,
    }
);

module.exports = mongoose.model('Cadastro', cadastroSchema, 'cadastro');
