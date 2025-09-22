import express from "express"; 
import { getAllFilmes, getFilmesById, getFilmeByGenero, getFilmeByDiretor, createFilme, deleteFilme, updateFilme} from "./../controllers/catalogoController.js";

const router = express.Router();

router.get("/", getAllFilmes);
router.get("/:id", getFilmesById);
router.get("/catalogo/:genero", getFilmeByGenero);
router.get ("/diretor/:diretor", getFilmeByDiretor);
router.post ("/", createFilme);
router.delete ("/:id", deleteFilme);
router.put ("/:id", updateFilme);

export default router; 