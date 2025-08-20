"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const petRouter_1 = __importDefault(require("../routes/petRouter"));
const adotanteRouter_1 = __importDefault(require("../routes/adotanteRouter"));
const abrigoRouter_1 = __importDefault(require("./abrigoRouter"));
const router = (app) => {
    app.use("/pets", petRouter_1.default);
    app.use("/adotantes", adotanteRouter_1.default);
    app.use("/abrigos", abrigoRouter_1.default);
};
exports.default = router;
