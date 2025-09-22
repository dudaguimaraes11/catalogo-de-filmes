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

// POST 

const createFilme = (req, res) => {
    const {titulo, diretor, genero, anoLancamento, duracao, classificacao, sinopse} = req.body; 


    if (!titulo || !diretor || !genero || !classificacao || !sinopse) {
        return res.status(400).json({
            success: false,
            message: "Os campos título, diretor, gênero, duração, classificação e sinopse são obrigatórios!"
        });
    }; 


    if (!duracao || duracao < 0) {
        return res.status(400).json({
            success: false,
            message: "O campo 'duração' é obrigatório e deve ser um número maior que 0!"
        });
    }; 

    if (!anoLancamento || anoLancamento > new Date().getFullYear()) {
        return res.status(400).json({
            success: false,
            message: "O campo ano de Lançamento é obrigatório para catalogar um filme. A data não pode ser superior a data atual."
        });
    }; 

    const novoFilme = {
        id: filmes.length + 1,
        titulo,
        diretor,
        genero, 
        duracao,
        classificacao,
        sinopse, 
        anoLancamento: new Date().getFullYear(),
    }

    filmes.push(novoFilme);
    res.status(201).json({
        success: true,
        message: "Filme cadastrado com sucesso!",
        filme: novoFilme
    })
}

// DELETE 

const deleteFilme = (req, res) => {
    let id = parseInt(req.params.id);

    const filmeParaRemover = filmes.find(f => f.id === id);

    if (!filmeParaRemover) {
        return res.status(404).json({
            success: false,
            message: `Esse filme não está no catálogo, ${id}`
        })
    }

    const filmesFiltrados = filmes.filter(filme => filme.id != id);

filmes.splice(0, filmes.length, ...filmesFiltrados);

res.status(200).json ({
    success: true,
    message: "O filme foi removido com sucesso",
    filmeParaRemover: filmeParaRemover
})
};

//UPDATE 

const updateFilme = (req, res) => {
    const id = parseInt(req.params.id); 
    const {titulo, diretor, genero, anoLancamento, duracao, classificacao, sinopse} = req.body; 

    const idParaEditar = id; 

    if (isNaN(idParaEditar)) {
        return res.status(400).json ({
            success: false, 
            message: "O id deve ser um número válido!"
        })
    }

    const filmeExiste = filmes.find(filme => filme.id === idParaEditar); 

    if (!filmeExiste) {
        return res.status(404).json ({
            success: false, 
            message: `Filme com Id: ${id} não está no catálogo.`
        })
    }

    const filmesAtualizados = filmes.map(filme => 
        filme.id === idParaEditar 
            ? { 
                ...titulo, 
                ...diretor,
                ...(genero),
                ...(anoLancamento && {anoLancamento: parseInt(anoLancamento)}),
                ...(duracao && {duracao: parseInt(duracao)}),
                ...classificacao,
                ...sinopse
            
              }
            : filme);

            // Atualizado o array com o splice 
            filmes.splice(0, filmes.length, ...filmesAtualizados); 
            
            const novoFilme = filmes.find(filme => filme.id === idParaEditar); 

            res.status(200).json({
                success: true, 
                message: `Dados do filme ID ${idParaEditar} atualizados com sucesso!`, 
                filme: novoFilme
            })
}; 

export {getAllFilmes, getFilmesById, getFilmeByGenero, getFilmeByDiretor, getFilmeByAnoLancamento, createFilme, deleteFilme, updateFilme}; 
