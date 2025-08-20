"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const Endereco_1 = __importDefault(require("./Endereco"));
const PetEntity_1 = __importDefault(require("./PetEntity"));
const senhaCriptografada_1 = require("../../utils/senhaCriptografada");
let AbrigoEntity = class AbrigoEntity {
    constructor(nome, celular, email, senha, endereco) {
        this.nome = nome;
        this.celular = celular;
        this.email = email;
        this.senha = senha;
        this.endereco = endereco;
    }
    async criptografarSenha() {
        if (this.senha) {
            this.senha = (0, senhaCriptografada_1.criaSenhaCriptografada)(this.senha);
        }
    }
};
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], AbrigoEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], AbrigoEntity.prototype, "nome", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], AbrigoEntity.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], AbrigoEntity.prototype, "celular", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], AbrigoEntity.prototype, "senha", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => Endereco_1.default, {
        nullable: true,
        cascade: true,
        eager: true,
    }),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", Endereco_1.default)
], AbrigoEntity.prototype, "endereco", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => PetEntity_1.default, (pet) => pet.abrigo),
    __metadata("design:type", Array)
], AbrigoEntity.prototype, "pets", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    (0, typeorm_1.BeforeUpdate)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AbrigoEntity.prototype, "criptografarSenha", null);
AbrigoEntity = __decorate([
    (0, typeorm_1.Entity)(),
    __metadata("design:paramtypes", [String, String, String, String, Endereco_1.default])
], AbrigoEntity);
exports.default = AbrigoEntity;
