class Veiculoviews{
    static sucesso(mensagem, dados, statusHttp = 200){
        return{ status: "Sucesso", codigoHttp: statusHttp, mensagem: mensagem, dados: dados};
    }


    static erro(mensagem, dados, statusHttp = 400){
        return{ status: statusHttp >= 500 ? "Erro Crítico do servidor (5xx)" : "Erro do cliente (4xx)", codigoHttp: statusHttp, mensagem: mensagem}; 
    }
};
module.exports= Veiculoviews;