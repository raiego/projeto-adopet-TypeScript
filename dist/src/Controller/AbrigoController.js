"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AbrigoEntity_1 = __importDefault(require("../config/entities/AbrigoEntity"));
const EnumHttpStatusCode_1 = require("../enum/EnumHttpStatusCode");
class AbrigoController {
    constructor(repository) {
        this.repository = repository;
    }
    async criaAbrigo(req, res) {
        const { nome, celular, email, senha, endereco } = req.body;
        const novoAbrigo = new AbrigoEntity_1.default(nome, celular, email, senha, endereco);
        const teste = await this.repository.criaAbrigo(novoAbrigo);
        console.log(teste);
        return res
            .status(201)
            .json({ dados: { id: novoAbrigo.id, nome, celular, email, endereco } });
    }
    async listaAbrigos(req, res) {
        const listaDeAbrigos = await this.repository.listaAbrigos();
        const dados = listaDeAbrigos.map((abrigo) => {
            return {
                id: abrigo.id,
                nome: abrigo.nome,
                celular: abrigo.celular,
                email: abrigo.email,
                endereco: abrigo.endereco !== null ? abrigo.endereco : undefined,
            };
        });
        return res.status(EnumHttpStatusCode_1.EnumHttpStatusCode.OK).json({ dados });
    }
    async atualizaAbrigo(req, res) {
        const { id } = req.params;
        await this.repository.atualizaAbrigo(Number(id), req.body);
        return res.sendStatus(EnumHttpStatusCode_1.EnumHttpStatusCode.NO_CONTENT);
    }
    async deletaAbrigo(req, res) {
        const { id } = req.params;
        await this.repository.deletaAbrigo(Number(id));
        return res.sendStatus(EnumHttpStatusCode_1.EnumHttpStatusCode.NO_CONTENT);
    }
    async atualizaEnderecoAbrigo(req, res) {
        const { id } = req.params;
        await this.repository.atualizaEnderecoAbrigo(Number(id), req.body);
        return res.sendStatus(EnumHttpStatusCode_1.EnumHttpStatusCode.OK);
    }
}
exports.default = AbrigoController;
