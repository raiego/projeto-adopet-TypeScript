"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const manipulaErros_1 = require("../utils/manipulaErros");
const Endereco_1 = __importDefault(require("../config/entities/Endereco"));
class AbrigoRepository {
    constructor(repository) {
        this.repository = repository;
    }
    async existeAbrigoComCelular(celular) {
        return !!(await this.repository.findOne({ where: { celular } }));
    }
    async existeAbrigoComEmail(email) {
        return !!(await this.repository.findOne({ where: { email } }));
    }
    async criaAbrigo(abrigo) {
        if ((await this.existeAbrigoComCelular(abrigo.celular)) ||
            (await this.existeAbrigoComEmail(abrigo.email))) {
            throw new manipulaErros_1.RequisicaoRuim("Já existe um abrigo com esse celular ou email!");
        }
        await this.repository.save(abrigo);
    }
    async listaAbrigos() {
        return await this.repository.find();
    }
    async atualizaAbrigo(id, newData) {
        const abrigoToUpdate = await this.repository.findOne({ where: { id } });
        if (!abrigoToUpdate) {
            throw new manipulaErros_1.NaoEncontrado("Abrigo não encontrado!");
        }
        Object.assign(abrigoToUpdate, newData);
        await this.repository.save(abrigoToUpdate);
    }
    async deletaAbrigo(id) {
        const abrigoToRemove = await this.repository.findOne({ where: { id } });
        if (!abrigoToRemove) {
            throw new manipulaErros_1.NaoEncontrado("Abrigo não encontrado!");
        }
        await this.repository.remove(abrigoToRemove);
    }
    async atualizaEnderecoAbrigo(idAbrigo, endereco) {
        const abrigo = await this.repository.findOne({
            where: { id: idAbrigo },
        });
        if (!abrigo) {
            throw new manipulaErros_1.NaoEncontrado("Abrigo não encontrado!");
        }
        const novoEndereco = new Endereco_1.default(endereco.cidade, endereco.estado);
        abrigo.endereco = novoEndereco;
        await this.repository.save(abrigo);
    }
}
exports.default = AbrigoRepository;
