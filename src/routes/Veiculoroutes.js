// Rota POST para cadastrar veículo, chama o Controller
Router.post('/veiculo', Veiculocontroller.cadastrar);
// Importa o fiscal
const verificarContentType = require('./middlewares/segurancaMiddleware');
// Ativa o fiscal antes das rotas
app.use(VerificarContentType);
// Suas rotas aqui embaixo
app.use('/api', veiculoRoutes);
