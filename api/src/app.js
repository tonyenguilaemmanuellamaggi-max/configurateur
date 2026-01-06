const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const swaggerUi = require('swagger-ui-express');
const fs = require('fs');
const connectDB = require('./config/db');
const categoryRoutes = require('./routes/categoryRoutes');
const componentRoutes = require('./routes/componentRoutes');
const configurationRoutes = require('./routes/configurationRoutes');
const partnerRoutes = require('./routes/partnerRoutes');
const priceRoutes = require('./routes/priceRoutes');
const userRoutes = require('./routes/userRoutes');

dotenv.config();
connectDB();

const app = express();
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5000'],
  credentials: true
}));
app.use(express.json());

// Serve source files so 'externalDocs' links in Swagger open the actual file content
const path = require('path');
app.use('/src', express.static(path.join(__dirname, '..', 'src')));

// Routes
app.use('/api/categories', categoryRoutes);
app.use('/api/components', componentRoutes);
app.use('/api/configurations', configurationRoutes);
app.use('/api/partners', partnerRoutes);
app.use('/api/prices', priceRoutes);
app.use('/api/users', userRoutes);

// Swagger - use generated JSON if available
const swaggerJsonPath = path.join(__dirname, 'swagger_output.json');
let swaggerDocument = null;
if (fs.existsSync(swaggerJsonPath)) {
  swaggerDocument = require(swaggerJsonPath);
} else {
  // Minimal fallback documentation
  swaggerDocument = {
    openapi: '3.0.0',
    info: { title: 'ConfigurateurPC API', version: '1.0.0' },
    paths: {}
  };
}
// Serve raw JSON at /swagger.json so users/tools can fetch it directly
app.get('/swagger.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerDocument);
});

// Swagger UI at /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Route de base
app.get('/', (req, res) => {
  res.json({ message: 'API Configurateur PC - Voir la documentation: http://localhost:5000/api-docs' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));