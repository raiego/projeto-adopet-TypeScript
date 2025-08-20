import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn
} from "typeorm";

@Entity()
export default class EnderecoEntity {
  @PrimaryGeneratedColumn()
  id!: number;
  @Column()
  cidade: string;
  @Column()
  estado: string;

  constructor(cidade: string, estado: string) {
    this.cidade = cidade;
    this.estado = estado;
  }
}