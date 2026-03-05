export default class Empresa {
    #cpnj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco, funcionario){
        this.razaoSocial = razaoSocial
        this.nomeFantasia = nomeFantasia
        this.#cpnj = cnpj
        this.endereco = endereco
        this.funcionario = funcionario
    }

    get getCnpj(){
        return this.#cpnj
    }
}