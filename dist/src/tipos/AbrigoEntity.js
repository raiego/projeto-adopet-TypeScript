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
const Endereco_1 = __importDefault(require("../config/entities/Endereco"));
const PetEntity_1 = __importDefault(require("../config/entities/PetEntity"));
let AbrigoEntity = class AbrigoEntity {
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
    __metadata("design:type", Object)
], AbrigoEntity.prototype, "", void 0);
__decorate([
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", Endereco_1.default)
], AbrigoEntity.prototype, "endereco", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => PetEntity_1.default, (pet) => pet.abrigo),
    __metadata("design:type", Array)
], AbrigoEntity.prototype, "pets", void 0);
AbrigoEntity = __decorate([
    (0, typeorm_1.Entity)()
], AbrigoEntity);
exports.default = AbrigoEntity;
