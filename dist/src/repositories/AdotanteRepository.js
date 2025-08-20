"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Endereco_1 = __importDefault(require("../config/entities/Endereco"));
const manipulaErros_1 = require("../utils/manipulaErros");
class AdotanteRepository {
    constructor(repository) {
        this.repository = repository;
    }
    async verificaCelularAdotante(celular) {
        return await this.repository.findOne({ where: { celular } });
    }
    async criaAdotante(adotante) {
        if (await this.verificaCelularAdotante(adotante.celular)) {
            throw new manipulaErros_1.RequisicaoRuim("Celular já cadastrado");
        }
        await this.repository.save(adotante);
    }
    async listaAdotantes() {
        return await this.repository.find();
    }
    async atualizaAdotante(id, newData) {
        const adotanteToUpdate = await this.repository.findOne({ where: { id } });
        if (!adotanteToUpdate) {
            throw new manipulaErros_1.NaoEncontrado("Adotante não encontrado");
        }
        Object.assign(adotanteToUpdate, newData);
        await this.repository.save(adotanteToUpdate);
        return { success: true };
    }
    async deletaAdotante(id) {
        const adotanteToRemove = await this.repository.findOne({ where: { id } });
        if (!adotanteToRemove) {
            throw new manipulaErros_1.NaoEncontrado("Adotante não encontrado");
        }
        await this.repository.remove(adotanteToRemove);
        return { success: true };
    }
    async atualizaEnderecoAdotante(idAdotante, endereco) {
        const adotante = await this.repository.findOne({ where: { id: idAdotante } });
        if (!adotante) {
            throw new manipulaErros_1.NaoEncontrado("Adotante não encontrado");
        }
        const novoEndereco = new Endereco_1.default(endereco.cidade, endereco.estado);
        adotante.endereco = novoEndereco;
        await this.repository.save(adotante);
        return { success: true };
    }
}
exports.default = AdotanteRepository;
