//Método para cadastrar veículo no banco de dados
class VeiculoModel {
    static async cadastrar(veiculo) {
        // Comando INSERT com ? no lugr dos valores
        const sql = "INSERT INTO tb_veiculo (cd_placa, nm_modelolo, ds_categoria, vl_diaria_frete, qt_quilometragem) VALUES (?, ?, ?, ?, ?)";
        // Extrai os valores do objeto 
        const valores = [veiculo.cd_placa, veiculo.nm_modelo, veiculo.ds_categoria, veiculo.vl_diaria_frete, veiculo.qt_quilometragem];
        // Executa o comando no banco de dados
        const [resultado] = await pool.execute(sql, valores);
        // Retorna o id do veículo cadastrado junto com os dados do veículo
        return { id_veiculo: resultado.insertId, ...veiculo };
    }

static async substituirCompleto(id_veiculo,veiculo){
          const sql = "UPDATE tb_veiculo SET cd_placa = ?, nm_modelo = ?, ds_categoria = ?, vl_diaria_frete= ?, qt_quilometragem= ? WHERE id_veiculo = ?";
        const valores = [veiculo.cd_placa, veiculo.nm_modelo, veiculo.ds_categoria, veiculo.vl_diaria_frete, veiculo.qt_quilometragem];
        const [resultado] = await pool.execute(sql, valores);
        return resultado.affectedRows;
    }
}

module.exports = VeiculoModel;  