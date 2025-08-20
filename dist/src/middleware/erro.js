"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.erroMiddleware = void 0;
const EnumHttpStatusCode_1 = require("../enum/EnumHttpStatusCode");
const erroMiddleware = (erro, req, res, next) => {
    const statusCode = erro.statusCode ?? EnumHttpStatusCode_1.EnumHttpStatusCode.INTERNAL_SERVER_ERROR;
    const mensagem = erro.statusCode ? erro.message : "Erro interno do servidor";
    res.status(statusCode).json({ mensagem });
    return next();
};
exports.erroMiddleware = erroMiddleware;
