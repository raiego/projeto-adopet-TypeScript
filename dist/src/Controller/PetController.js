"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const PetEntity_1 = __importDefault(require("../config/entities/PetEntity"));
class PetController {
    constructor(repository) {
        this.repository = repository;
    }
    async criaPet(req, res) {
        const { adotado, especie, dataDeNascimento, nome, porte } = req.body;
        const novoPet = new PetEntity_1.default(nome, especie, dataDeNascimento, adotado, porte);
        await this.repository.criaPet(novoPet);
        return res.status(201).json({ dados: { id: novoPet.id, nome, especie, porte } });
    }
    async listaPets(req, res) {
        const listaDePets = await this.repository.listapet();
        const dados = listaDePets.map((pet) => {
            return {
                id: pet.id,
                nome: pet.nome,
                especie: pet.especie,
                porte: pet.porte !== null ? pet.porte : undefined,
            };
        });
        return res.status(200).json({ dados });
    }
    async atualizaPet(req, res) {
        const { id } = req.params;
        await this.repository.atualizaPet(Number(id), req.body);
        return res.sendStatus(204);
    }
    async deletaPet(req, res) {
        const { id } = req.params;
        await this.repository.deletaPet(Number(id));
        return res.sendStatus(204);
    }
    async adotaPet(req, res) {
        const { pet_id, adotante_id } = req.params;
        await this.repository.adotaPet(Number(pet_id), Number(adotante_id));
        return res.sendStatus(204);
    }
    async buscaPetPorCampoGenerico(req, res) {
        const { campo, valor } = req.query;
        const listaDePets = await this.repository.buscaPetPorCampoGenerico(campo, valor);
        return res.status(202).json(listaDePets);
    }
}
exports.default = PetController;
