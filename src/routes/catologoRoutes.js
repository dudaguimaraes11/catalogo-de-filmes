import express from "express"; 
import { getAllFilmes, getFilmesById, getFilmeByGenero, getFilmeByDiretor} from "./../controllers/catalogoController.js";

const router = express.Router();

router.get("/", getAllFilmes);
router.get("/:id", getFilmesById);
router.get("/catalogo/:genero", getFilmeByGenero);
router.get ("/diretor/:diretor", getFilmeByDiretor);

export default router; 