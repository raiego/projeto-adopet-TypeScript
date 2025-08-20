import { Request, Response } from "express";
import AdotanteEntity from "../config/entities/AdotanteEntity";
import InterfaceAdotanteRepository from "../repositories/interfaces/InterfaceAdotanteRepository";
import EnderecoEntity from "../config/entities/Endereco";
import { TipoRequestBodyAdotante, TipoRequestParamsAdotante, TipoResponseBodyAdotante } from "../tipos/tiposAdotante";

export default class AdotanteController {
  private repository: InterfaceAdotanteRepository;
  constructor(repository: InterfaceAdotanteRepository) {
    this.repository = repository;
  }

  async criaAdotante(
    req: Request<{}, {}, TipoRequestBodyAdotante>,
    res: Response<TipoResponseBodyAdotante>
  ) {
      const { nome, celular, endereco, foto, senha } = req.body as AdotanteEntity;

      const novoAdotante = new AdotanteEntity(
        nome,
        senha,
        celular,
        foto,
        endereco
      );

      await this.repository.criaAdotante(novoAdotante);
      return res
      .status(201)
      .json({ dados: { id:novoAdotante.id, nome, celular, endereco } });
    }
  
  async atualizaAdotante(req: Request<TipoRequestParamsAdotante, {}, TipoRequestBodyAdotante>,
    res: Response<TipoResponseBodyAdotante>) {
    const { id } = req.params;
    await this.repository.atualizaAdotante(
      Number(id),
      req.body as AdotanteEntity
    );

    return res.sendStatus(204);
  }

  async listaAdotantes(req: Request<TipoRequestParamsAdotante, {}, TipoRequestBodyAdotante>,
    res: Response<TipoResponseBodyAdotante>) {
    const listaDeAdotantes = await this.repository.listaAdotantes();
    const dados=listaDeAdotantes.map((adotante)=>{
      return { 
        id:adotante.id,
        nome: adotante.nome,
        celular: adotante.celular,
        endereco: adotante.endereco!==null?adotante.endereco:undefined,
      };
    });
    return res.json({dados});
  }

  async deletaAdotante(req: Request<TipoRequestParamsAdotante, {}, TipoRequestBodyAdotante>,
    res: Response<TipoResponseBodyAdotante>) {
    const { id } = req.params;

    await this.repository.deletaAdotante(
      Number(id)
    );

    return res.sendStatus(204);
  }

  async atualizaEnderecoAdotante(
    req: Request<TipoRequestParamsAdotante, {}, EnderecoEntity>,
    res: Response<TipoResponseBodyAdotante>) {
    const { id } = req.params;

    await this.repository.atualizaEnderecoAdotante(
      Number(id), req.body
    );
    return res.sendStatus(204);
  }
}
