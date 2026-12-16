const Veiculoviews = require('../Views/Veiculoviews');
const Veiculomodel = require('../Models/Veiculomodel');

class Veiculocontroller{
 static tratarErro(res, erro) {
        if (erro.code === "ER_DUP_ENTRY" || erro.errno === 1062) {
            return res.status(409).json(Veiculoviews.erro("Conflito (409): Este cd_sku já está cadastrado na tabela tb_veiculos!", 409));
        }
        return res.status(500),json(Veiculoviews.erro(`Falha interna no servidor: ${erro.message}`, 500));
    }
     static async listar(req, res) {
        try {
            const { ds_categoria } = req.query;
            const veiculo = await Veiculomodel.listarTodos(ds_categoria);
            return res.status(200).json(Veiculoviews.sucesso("Registros de tb_veiculo listados com sucesso.", id_veiculo, 200));
        } catch (erro) {
            return Veiculocontroller.tratarErro(res, erro);
        }
    }

     static async buscarPorId(req, res) {
        try {
            const id_veiculo= parseInt(req.params.id, 10);
            if (inNaN(id_veiculo) || id_veiculo <= 0) {
                return res.status(400).json(Veiculoviews.erro("Parâmetro id_produto inválido na URL", 400));
            }

            const veiculo = await Veiculomodel.buscarPorId(id_veiculo);
            if (!veiculo) {
                return res.status(404).json(Veiculoviews.erro(`Registro com id_veiculo ${id_veiculo} não encontrado.`, 404));
            }
            return res.status(200).json(Veiculoviews.sucesso("Registro localizado com sucesso.", veiculo, 200));
        } catch (erro) {
            return Veiculocontroller.tratarErro(res, erro);
        }
}

            static async cadastrar(req, res) {
        try {
            const { cd_placa, nm_modelo, ds_categoria, vl_diaria_frete, qt_quilometragem } = req.body || {};
            if (!cd_placa || !nm_modelo || !ds_categoria) {
                return res.status(400).json(Veiculoviews.erro("Os campos cd_placa, nm_modelo e ds_categoria devem estar preenchidos.", 400));
            }
            const valorDiaria = Number(vl_diaria_frete);
            const quantidadeKm = qt_quilometragem !== undefined ? parseInt (qt_quilometragem, 10) : 0;
            if (isNaN(valorDiaria) || valorDiaria <= 0 || isNaN(quantidadeKm) || quantidadeKm <0) {
                return res.status(422).json(Veiculoviews.erro("Erro 422: Os valores devem ser maior que 0 e não podem ser negativos.", 422));
            }


            const novoRegistro = await Veiculomodel.cadastrar({
                cd_placa: String(cd_placa).trim().toUpperCase(),
                nm_modelo: String(nm_modelo).trim(),
                ds_categoria: String(ds_categoria).trim(),
                vl_diaria_frete: valorDiaria,
                qt_quilometragem: quantidadeKm
            });
            return res.status(201).json(Veiculoviews.sucesso("Cadastro feito com sucesso.", novoRegistro, 201));
        } catch (erro) {
            return Veiculocontroller.tratarErro(res, erro);
        }
}
static async substituir(req,res) {
        try {
            const id_veiculo = parseInt(req.params.id, 10);
            if (isNaN(id_veiculo) || id_veiculo <= 0){
                return res.status(400).json(Veiculoviews.erro("Parâmetro Inválido", 400))
            }
            const { cd_placa, nm_modelo, ds_categoria, vl_diaria_frete, qt_quilometragem } = req.body || {};
            const valorDiaria = Number(vl_diaria_frete);
            const quantidadeKm = parseInt(qt_quilometragem, 10);
            if (!cd_placa || !nm_modelo || !ds_categoria || vl_diaria_frete === undefined || vl_diaria_frete === "" || qt_quilometragem === undefined || qt_quilometragem === "") {
                return res.status(400).json(Veiculoviews.erro("Preencha todos os campos.", 400));
            }
            if (isNaN(valorDiaria) || valorDiaria < 0 || isNaN(quantidadeKm) || quantidadeKm < 0) {
                return res.status(422).json(Veiculoviews.erro("Informe um valor válido.", 422));
            }
            
            const linhasAfetadas = await Veiculomodel.substituirCompleto(id_veiculo, {
                cd_placa: String(cd_placa).trim().toUpperCase(),
                nm_modelo: String(nm_modelo).trim(),
                ds_categoria: String(ds_categoria).trim(),
                vl_diaria_frete: valorDiaria,
                qt_quilometragem: quantidadeKm
            });
            if (linhasAfetadas === 0) {
                return res.status(404).json(Veiculoviews.erro(`${id_veiculo} não existe no banco.`, 404));
            }
            const registroAtualizado = await Veiculomodel.buscarPorId(id_veiculo);
            return res.status(200).json(Veiculoviews.sucesso("Substituição feita com sucesso.", registroAtualizado, 200));
        } catch (erro) {
            return Veiculocontroller.tratarErro(res, erro);
        }
    }

    static async deletar(req, res) {
        try {
            const id_veiculo = parseInt(req.params.id, 10);
            const linhasAfetadas =  await Veiculomodel.deletarPorId(id_veiculo);
            if (isNaN(id_veiculo) || id_veiculo <= 0){
                return res.status(400).json(Veiculoviews.erro("Informe um valor válido.", 400));
            }
            if (linhasAfetadas === 0) {
                return res.status(404).json(Veiculoviews.erro("Registro não encontrado no banco.", 404));
            }
            return res.status(204).end();
        } catch (erro) {
            return Veiculocontroller.tratarErro(res, erro);
        }
    }
}
    module.exports= Veiculocontroller;
