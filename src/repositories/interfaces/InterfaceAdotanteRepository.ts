import AdotanteEntity from "../../config/entities/AdotanteEntity";
import EnderecoEntity from "../../config/entities/Endereco";
import PetEntity from "../../config/entities/PetEntity";
import EnumPorte from "../../enum/EnumPorte";

export default interface InterfaceAdotanteRepository {
  criaAdotante(adotante: AdotanteEntity): void | Promise<void>;

  listaAdotantes(): AdotanteEntity[] | Promise<AdotanteEntity[]>;

  atualizaAdotante(id: number, adotante: AdotanteEntity): void;

  deletaAdotante(id: number): void;

  atualizaEnderecoAdotante(idAdotante:number, endereco:EnderecoEntity): void;

}