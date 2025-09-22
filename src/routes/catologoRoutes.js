import express from "express"; 
import { getAllFilmes, getFilmesById, getFilmeByGenero, getFilmeByDiretor, getFilmeByAnoLancamento, getFilmeByClassificacao, createFilme, deleteFilme, updateFilme} from "./../controllers/catalogoController.js";

const router = express.Router();

router.get("/", getAllFilmes);
router.get("/:id", getFilmesById);
router.get("/genero/:genero", getFilmeByGenero);
router.get ("/diretor/:diretor", getFilmeByDiretor);
router.get ("/anoLancamento/:anoLancamento", getFilmeByAnoLancamento);
router.get ("/classficacao/:classificacao", getFilmeByClassificacao);
router.post ("/", createFilme);
router.delete ("/:id", deleteFilme);
router.put ("/:id", updateFilme);

export default router; 