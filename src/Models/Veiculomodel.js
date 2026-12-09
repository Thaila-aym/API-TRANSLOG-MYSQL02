const mysql = require("mysql2/promise");

class Veiculomodel {
    static async listarTodos(ds_categoria) {
        if (ds_categoria) {
            const [linhas] = await pool.execute("SELECT * FROM tb_veiculo WHERE ds_categoria = ? ORDER BY id_veiculo DESC", [ds_categoria]);
            return linhas;
        }

        const [linhas] = await pool.execute("SELECT * FROM tb_veiculo ORDER BY id_veiculo DESC");
        return linhas;
    }

     static async buscarPorId(id_veiculo) {
        const [linhas] = await pool.execute("SELECT * FROM tb_produtos WHERE id_veiculo = ?", [id_veiculo]);
        return linhas[0];
    }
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
}
module.exports = Veiculomodel;