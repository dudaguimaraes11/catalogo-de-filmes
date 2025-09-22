import dados from "../models/dados.js"; 
const {filmes} = dados; 

// GET

const getAllFilmes = (req, res) => {
    const resultado = filmes; 
    res.status(200).json ({
        total: filmes.length,
        filmes: resultado
    })
};

const getFilmesById = (req, res) => {
    let id = parseInt(req.params.id);

    const filme = filmes.find(f => f.id === id);

    if (filme) {
        return res.status(200).json({
            success: true,
            filme: filme
        })
    }

    res.status(400).json({
        success: false,
        message: "Filme não encontrado!"
    })
}

// GET by Gênero
const getFilmeByGenero = (req, res) => {
    const genero = (req.params.genero);
    const filme = filmes.find(f => f.genero === genero);


    if (genero) {
        return res.status(200).json({
            success: true,
            genero: genero
        })
    }
    res.status(400).json({
        success: false,
        message: "Gênero não encontrado!"
    })
}


// Get By Diretor
const getFilmeByDiretor = (req, res) => {
    const diretor = (req.params.diretor);
    const filme = filmes.find(f => f.diretor === diretor);


    if (diretor) {
        return res.status(200).json({
            success: true,
            diretor: diretor
        })
    }
    res.status(400).json({
        success: false,
        message: "Diretor não encontrado!"
    })
}

// Get By Ano de Lançamento
const getFilmeByAnoLancamento = (req, res) => {
    const anoLancamento = (req.params.anoLancamento);
    const filme = filmes.find(f => f.anoLancamento === anoLancamento);


    if (anoLancamento) {
        return res.status(200).json({
            success: true,
            anoLancamento: anoLancamento
        })
    }
    res.status(400).json({
        success: false,
        message: "Filme com este ano de lançamento não encontrado!"
    })
}

