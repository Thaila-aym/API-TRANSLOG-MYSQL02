const validarHeadersJson = (req, res, nesxt) => {
    const accept = req.headers["accept"] || "*/*";
    if (!accept.includes("application/json") && !accept.includes("*/*")) {
        return res.status(406).json({ status: "Erro 406", mensagem: "A API  responde exclusivamente em aplicação/json" });
    }
        const contentType = req.headers["content-type"] || "";
        if(!contentType.includes("application/json")) {
            return res.status(415).json({status: "Erro 415", mensagem: "obrigatorio enviar o Content-Type: application/json"});
        }
        nesxt();
    }
module.exports = { validarHeadersJson};

