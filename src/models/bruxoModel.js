//é no odel que fazemos a consulta para o banco de dados
//ex: SELECT * FROM bruxos; pórem no prisma vamos usar comandos que absrai a query -> mas ainda sim é query para o BD

//importar o prisma client
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

//criar exportando a variavel -> findAll(encontreTodos) que vai ser o SELECT * FROM bruxos;
export const encontreTodos = async() => {
    //SELECT * FROM bruxos;
    return await prisma.bruxo.findMany({
        orderBy: { nome: 'asc'}
    });
}

export const encontreUm = async(id) => {
    //SELECT * FROM bruxos WHERE id = 1;
    return await prisma.bruxo.findUnique({
        where: { id: Number(id) }
    })
}

export const criar = async (dado) => {
    return await prisma.bruxo.create({
        data:{
            nome: dado.nome,
            casa: dado.casa,
            patrono: dado.patrono,
            varinha: dado.varinha,
            anoMatricula: dado.anoMatricula
        }
    })
}

export const deletar = async (id) => {
    return await prisma.bruxo.delete({
        where: { od: Number(id)}
    })
}