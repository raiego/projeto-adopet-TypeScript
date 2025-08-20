"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const PetEntity_1 = __importDefault(require("./entities/PetEntity"));
const AdotanteEntity_1 = __importDefault(require("./entities/AdotanteEntity"));
const Endereco_1 = __importDefault(require("./entities/Endereco"));
const AbrigoEntity_1 = __importDefault(require("./entities/AbrigoEntity"));
exports.AppDataSource = new typeorm_1.DataSource({
    type: "sqlite",
    database: "./src/config/database.sqlite",
    entities: [PetEntity_1.default, AdotanteEntity_1.default, Endereco_1.default, AbrigoEntity_1.default],
    synchronize: true
});
