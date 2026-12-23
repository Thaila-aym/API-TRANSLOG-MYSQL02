class SegurancaMiddlewares {
  // Função fiscal que verifica o tipo de conteúdo da requisição
  static async validarHeadersJson(req, res, next) {
  // Se o método for POST, precisa verificar o cabeçalho
  if (req.method === 'POST') {
    // Pega o cabeçalho Content-Type que o cliente enviou
    const contentType = req.headers['content-type'];
    // Se não vier application/json, bloqueia
    if (!contentType || !contentType.includes('application/json')) {
      // Devolve erro 415 - tipo não suportado
      return res.status(415).json({
        erro: 'Content-Type deve ser application/json'
      });
    }
  }
  // Se está tudo certo, deixa passar para a próxima etapa
  next();
}
}
// Exporta a função para usar no index.js
module.exports = validarHeadersJson;

