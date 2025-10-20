//logica(filtros), tratativa de erros e regras de negocios

import * as bruxoModel from './../models/bruxoModel.js'

export const listarTodos = async (req, res) => {
    try{
        const bruxos = await bruxoModel.encontreTodos();

        if(!bruxos || bruxos.length === 0) {
            res.status(404).json({
                total: 0,
                mensagem: 'Não há bruxos na lista',
                bruxos
            })
        }

        res.status(200).json({
            total: bruxos.length,
            mensagem: 'Lista de Bruxos',
            bruxos
        })
    }catch (error) {
        res.status(500).json({
            erro:'Erro interno de servidor',
            detalhes: error.message,
            status: 500
        })
    }
}

export const listaUm = async (req, res) => {
    try{
        const id = parseInt( req.params.id);
        const bruxo = await bruxoModel.encontreUm(id);

        if(!bruxo){
            return res.status(404).json({
                erro: 'bruxo não encontrado',
                mensagem: 'verifique o id do bruxo',
                id: id
            })
        }
    }catch (error){
    res.status(500).json({
        erro:'Erro interno de servidor',
        detalhes: error.message,
        status: 500
    })
}
}