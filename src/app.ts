import "express-async-errors";
import express, { Request, Response } from "express";
import router from "./routes";
import "reflect-metadata"
import { AppDataSource } from "./config/dataSource";
import { error } from "console";
import { erroMiddleware } from "./middleware/erro";
const app = express();
app.use(express.json());
router(app);

app.use(erroMiddleware);

AppDataSource.initialize().then(()=>{
    console.log("Banco de dados conectado");
})
 .catch((erro) => {
    console.log(erro);
 });

export default app;
