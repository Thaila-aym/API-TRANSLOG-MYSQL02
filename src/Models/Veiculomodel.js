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

}
module.exports = Veiculomodel;