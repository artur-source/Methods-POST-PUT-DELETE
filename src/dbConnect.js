const dns = require('dns');
const mongoose = require('mongoose');
require('dotenv').config();

dns.setServers(['8.8.8.8', '1.1.1.1']);

const MONGO_URI = process.env.MONGO_URI;

async function connectDatabase() {
    console.log('[MongoDB] Tentando conectar ao banco de dados.');

    try {
        if (!MONGO_URI) {
            throw new Error('A variavel MONGO_URI nao foi configurada no arquivo .env.');
        }

        await mongoose.connect(MONGO_URI, {
            serverSelectionTimeoutMS: 20000,
        });

        console.log('[MongoDB] Conexao realizada com sucesso.');
    } catch (error) {
        console.error('[MongoDB] Erro ao conectar:', error.message);
        throw error;
    }
}

module.exports = connectDatabase;
