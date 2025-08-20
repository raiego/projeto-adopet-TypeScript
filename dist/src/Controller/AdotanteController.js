"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AdotanteEntity_1 = __importDefault(require("../config/entities/AdotanteEntity"));
class AdotanteController {
    constructor(repository) {
        this.repository = repository;
    }
    async criaAdotante(req, res) {
        const { nome, celular, endereco, foto, senha } = req.body;
        const novoAdotante = new AdotanteEntity_1.default(nome, senha, celular, foto, endereco);
        await this.repository.criaAdotante(novoAdotante);
        return res
            .status(201)
            .json({ dados: { id: novoAdotante.id, nome, celular, endereco } });
    }
    async atualizaAdotante(req, res) {
        const { id } = req.params;
        await this.repository.atualizaAdotante(Number(id), req.body);
        return res.sendStatus(204);
    }
    async listaAdotantes(req, res) {
        const listaDeAdotantes = await this.repository.listaAdotantes();
        const dados = listaDeAdotantes.map((adotante) => {
            return {
                id: adotante.id,
                nome: adotante.nome,
                celular: adotante.celular,
                endereco: adotante.endereco !== null ? adotante.endereco : undefined,
            };
        });
        return res.json({ dados });
    }
    async deletaAdotante(req, res) {
        const { id } = req.params;
        await this.repository.deletaAdotante(Number(id));
        return res.sendStatus(204);
    }
    async atualizaEnderecoAdotante(req, res) {
        const { id } = req.params;
        await this.repository.atualizaEnderecoAdotante(Number(id), req.body);
        return res.sendStatus(204);
    }
}
exports.default = AdotanteController;
