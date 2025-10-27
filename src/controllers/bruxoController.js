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

export const criar = async (req, res) => {
    try {
     const camposObrigatorios = ['nome', 'casa', 'varinha', 'anoMatricula'];

const faltando = camposObrigatorios.filter(campo => !dado[campo]);

if (faltando.length > 0) {
  return res.status(400).json({
    erro: `Os seguintes campos são obrigatórios: ${faltando.join(', ')}.`
  });
}

const casasValidas = ['Grifinória', 'Sonserina', 'Corvinal', 'Lufa-Lufa'];
    if (!casasValidas.includes(casa)) {
      return res.status(400).json({
        erro: 'Casa inválida! O Chapéu Seletor só reconhece as 4 casas',
        casasValidas
      });
}

    const novoBruxo = await bruxoModel.criar(req.body)

    res.status(201).json({
        mensagem: 'Bruxo criado com sucesso',
        bruxo:novoBruxo
    })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao criar bruxo',
            detalhes: error.message
        })
    }
}

export const deletar = async (req,ser) => {
    try {
        const id = parseIntI(req.params.id);

        const bruxoExiste = await bruxoModel. encontreUm(id);

        if(!bruxoExiste){
            return res.status(404).json({
                erro: ' Bruxo não encontrado com esse id',
                id: id
            })
        }

        await bruxoModel.deletar(id);

        res.status(200).json({
            mensagem: 'Bruxo apagado com sucesso',
            bruxoRemovido: bruxoExiste
        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao apagar bruxo',
            detalhes: error.message
        })
        
    }
}