import Descritor from "./descritorEmpresa.js";
import Empresa from "./empresa.js";
import Endereco from "./endereco.js";
import Funcionario from "./funcionario.js";
import Telefone from "./telefone.js";

let endereco = new Endereco(123, 'Av. Paulisra', 'Jardim Paulista', 'SP')
let telefone = new Telefone('12', '238828893')
let funcionario = new Funcionario('tony stark', '128823302', '828389210', endereco, telefone)
let funcionarios = [funcionario]
let empresa = new Empresa('abc ltda', 'mercado online', '23988328998', endereco, funcionarios)

let descritor = new Descritor
descritor.descrever(empresa)