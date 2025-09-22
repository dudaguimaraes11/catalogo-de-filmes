import express from "express";
import dotenv from "dotenv";
import catalogoRoutes from "./src/routes/catologoRoutes.js"

const app = express();
app.use(express.json());

dotenv.config();
const serverPort = process.env.PORT || 4001;

app.get("/", (req,res)=> {
    res.send("Servidor funcionando!")
});

app.use("/catalogo", catalogoRoutes);

app.listen(serverPort, () => {
    console.log(`Servidor rodando em http://localhost:${serverPort}`);
});