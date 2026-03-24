require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const advocateRoutes = require('./routes/advocate');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const cors = require('cors');

const swaggerDoc = YAML.load('./swagger.yaml');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));
app.use('/api/v1/advocates', advocateRoutes);

// DB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/digit')
  .then(() => console.log('MongoDB Connected ✅'))
  .catch(err => console.error('DB Error ❌', err));

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));