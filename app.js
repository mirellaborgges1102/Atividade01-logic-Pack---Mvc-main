// Atividade1-API  Logic Pack 

import express from 'express';
import professoresRoutes from './routes/professoresroutes.js';


const app = express();
const PORT = 3000;

app.use(express.json());
app.use(professoresRoutes);



// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});