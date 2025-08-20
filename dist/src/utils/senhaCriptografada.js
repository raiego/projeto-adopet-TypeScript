"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.criaSenhaCriptografada = void 0;
const crypto_1 = __importDefault(require("crypto"));
const criaSenhaCriptografada = (senha) => {
    const salt = crypto_1.default.randomBytes(16).toString("hex");
    const hash = crypto_1.default.createHmac("sha256", salt);
    hash.update(senha);
    return hash.digest("hex");
};
exports.criaSenhaCriptografada = criaSenhaCriptografada;
