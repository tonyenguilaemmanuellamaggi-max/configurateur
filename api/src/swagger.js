const swaggerAutogen = require('swagger-autogen')();
const path = require('path');

const outputFile = path.join(__dirname, 'swagger_output.json');
const endpointsFiles = [
  './routes/categoryRoutes.js',
  './routes/componentRoutes.js',
  './routes/configurationRoutes.js',
  './routes/partnerRoutes.js',
  './routes/priceRoutes.js',
  './routes/userRoutes.js'
];

const doc = {
  info: {
    title: 'ConfigurateurPC API',
    description: 'API pour configuration de PC sur mesure'
  },
  host: 'localhost:5000',
  schemes: ['http'],
  tags: [
    { name: 'Utilisateurs', description: 'Endpoints pour la gestion des utilisateurs (register, login, profile)', externalDocs: { description: 'Fichiers source', url: '/src/controllers/userController.js' } },
    { name: 'Composants', description: 'CRUD des composants (CPU, GPU, RAM...)', externalDocs: { description: 'Fichiers source', url: '/src/controllers/componentController.js' } },
    { name: 'Partenaires', description: 'Gestion des partenaires marchands', externalDocs: { description: 'Fichiers source', url: '/src/controllers/partnerController.js' } },
    { name: 'Prix', description: 'Gestion des prix par partenaire', externalDocs: { description: 'Fichiers source', url: '/src/controllers/priceController.js' } },
    { name: 'Configurations', description: 'Création, modification et export des configurations', externalDocs: { description: 'Fichiers source', url: '/src/controllers/configurationController.js' } },
    { name: 'Catégories', description: 'Liste des catégories de composants', externalDocs: { description: 'Fichiers source', url: '/src/controllers/categoryController.js' } }
  ],
  definitions: {
    User: {
      type: 'object',
      properties: {
        _id: { type: 'string' },
        name: { type: 'string', example: 'Jean Dupont' },
        email: { type: 'string', example: 'jean@example.com' },
        role: { type: 'string', example: 'user' }
      }
    },
    Component: {
      type: 'object',
      properties: {
        _id: { type: 'string' },
        category: { type: 'string', example: 'CPU' },
        brand: { type: 'string', example: 'Intel' },
        title: { type: 'string', example: 'Core i9-13900K' },
        description: { type: 'string' },
        model: { type: 'string' },
        specs: { type: 'object', example: { cores: 24, frequency: '3.0 GHz' } },
        image: { type: 'string' }
      }
    },
    Partner: {
      type: 'object',
      properties: {
        _id: { type: 'string' },
        name: { type: 'string', example: 'Amazon France' },
        url: { type: 'string', example: 'https://amazon.fr' },
        affiliationDetails: { type: 'object' }
      }
    },
    Price: {
      type: 'object',
      properties: {
        _id: { type: 'string' },
        componentId: { type: 'string' },
        partnerId: { type: 'string' },
        price: { type: 'number', example: 299.99 }
      }
    },
    Configuration: {
      type: 'object',
      properties: {
        _id: { type: 'string' },
        name: { type: 'string', example: 'Gaming PC 2024' },
        user: { type: 'string' },
        components: { type: 'array', items: { type: 'string' } },
        totalPrice: { type: 'number' }
      }
    },
    Category: {
      type: 'object',
      properties: {
        _id: { type: 'string' },
        name: { type: 'string', example: 'GPU' }
      }
    }
  }
};

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
  console.log('Swagger doc generated at', outputFile);
});
