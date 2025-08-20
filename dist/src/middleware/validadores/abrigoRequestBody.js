"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.middlewareValidadorBodyAbrigo = void 0;
const yup = __importStar(require("yup"));
const yup_locale_pt_1 = require("yup-locale-pt");
const tratarErroValidacaoYup_1 = __importDefault(require("../../utils/tratarErroValidacaoYup"));
yup.setLocale(yup_locale_pt_1.pt);
const esquemaBodyAbrigo = yup.object({
    nome: yup.string().defined().required(),
    celular: yup
        .string()
        .defined()
        .matches(/^(\(?[0-9]{2}\)?)? ?([0-9]{4,5})-?([0-9]{4})$/gm, "celular inválido")
        .required(),
    email: yup.string().email().defined().required(),
    senha: yup
        .string()
        .defined()
        .required()
        .matches(/^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/gm, "senha inválida"),
});
const middlewareValidadorBodyAbrigo = async (req, res, next) => {
    (0, tratarErroValidacaoYup_1.default)(esquemaBodyAbrigo, req, res, next);
};
exports.middlewareValidadorBodyAbrigo = middlewareValidadorBodyAbrigo;
