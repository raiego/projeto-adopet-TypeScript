"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const manipulaErros_1 = require("../utils/manipulaErros");
class PetRepository {
    constructor(petRepository, adotanteRepository) {
        this.petRepository = petRepository;
        this.adotanteRepository = adotanteRepository;
    }
    async criaPet(pet) {
        this.petRepository.save(pet);
    }
    async listapet() {
        return await this.petRepository.find();
    }
    async atualizaPet(id, newData) {
        const petToUpdate = await this.petRepository.findOne({ where: { id } });
        if (!petToUpdate) {
            throw new manipulaErros_1.NaoEncontrado("Pet não encontrado");
        }
        Object.assign(petToUpdate, newData);
        await this.petRepository.save(petToUpdate);
        return { success: true };
    }
    async deletaPet(id) {
        const petToRemove = await this.petRepository.findOne({ where: { id } });
        if (!petToRemove) {
            throw new manipulaErros_1.NaoEncontrado("Pet não encontrado");
        }
        await this.petRepository.remove(petToRemove);
        return { success: true };
    }
    async adotaPet(idPet, idAdotante) {
        const pet = await this.petRepository.findOne({ where: { id: idPet } });
        if (!pet) {
            throw new manipulaErros_1.NaoEncontrado("Pet não encontrado");
        }
        const adotante = await this.adotanteRepository.findOne({
            where: { id: idAdotante },
        });
        if (!adotante) {
            throw new manipulaErros_1.NaoEncontrado("Adotante não encontrado");
        }
        pet.adotante = adotante;
        pet.adotado = true;
        await this.petRepository.save(pet);
        return { success: true };
    }
    async buscaPetPorCampoGenerico(campo, valor) {
        const pets = await this.petRepository.find({ where: { [campo]: valor } });
        return pets;
    }
}
exports.default = PetRepository;
