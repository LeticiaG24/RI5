export default class Descritor {
    descrever(empresa){
        let descricao = `razão social: ${empresa.razaoSocial}\n`
        descricao += `nome fantasia: ${empresa.nomeFantasia}\n`
        descricao += `cnpj: ${empresa.getCnpj}\n`
        descricao += `endereço\n`
        descricao += `rua: ${empresa.endereco.rua}, bairro: ${empresa.endereco.bairro}, cidade: ${empresa.endereco.cidade}, numero: ${empresa.endereco.numero}\n`
        descricao += `\nfuncionários\n`
        for (let funcionario of empresa.funcionario){
            descricao += `nome: ${funcionario.nome}\n`
            descricao += `matrícula: ${funcionario.matricula}\n`
            descricao += `cpf: ${funcionario.cpf}\n`
            descricao += `rua: ${funcionario.endereco.rua}, bairro: ${funcionario.endereco.bairro}, cidade: ${funcionario.endereco.cidade}, número: ${funcionario.endereco.numero}`
        }
        console.log(descricao)
    }
}