import PetEntity from "../../config/entities/PetEntity"

export default interface InterfacePetRepository {
    criaPet(pet: PetEntity): void;
    listapet(): Array<PetEntity> | Promise<PetEntity[]>;
    atualizaPet(id: number, pet: PetEntity): void;

    deletaPet(id: number): void;
    adotaPet(idPet: number, idAdotante: number):void;

    buscaPetPorCampoGenerico<Tipo extends keyof PetEntity>(
      campo:Tipo,
      valor: PetEntity[Tipo]
    ): Promise<PetEntity[]> | PetEntity[];
}