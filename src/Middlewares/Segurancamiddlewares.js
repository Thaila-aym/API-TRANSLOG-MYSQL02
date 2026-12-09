const validarHeadersJson = (req, res, next) => {
    const accept = req.headers["accept"] || "*/*";
    if (!accept.includes("application/json") && !accept.includes("*/*")) {
        return res.status(406).json({ status: "Erro 406", mensagem: "A API  responde exclusivamente em aplicação/json" });
    }
        const contentType = req.headers["content-type"] || "";
        if(!contentType.includes("application/json")) {
            return res.status(415).json({status: "Erro 415", mensagem: "obrigatorio enviar o Content-Type: application/json"});
        }
        next();
        
         // Se o método for POST, precisa verificar o cabeçalho
            if (req.method === 'POST') {
            // Pega o cabeçalho Content-Type que o cliente enviou
           const contentType = req.headers['content-type'];
             // Se não vier application/json, bloqueia
             if (!contentType || !contentType.includes('application/json')) {
               // Devolve erro 415 - tipo não suportado
              return res.status(415).json({  erro: 'Content-Type deve ser application/json'});
    }
  }
  // Se está tudo certo, deixa passar para a próxima etapa
  next();
}

module.exports = { validarHeadersJson};

