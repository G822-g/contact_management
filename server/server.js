const cors = require('cors');
require('dotenv').config();

const express = require('express');
const contactRoutes = require("../routes/contactroutes");
const userRoutes = require("../routes/userroutes");
const errorHandler = require("../middleware/errorhandler");
const connectDB = require('../config/dbconnection');

connectDB();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/contacts', contactRoutes);
app.use('/api/users', userRoutes);

app.use(errorHandler); 

const port = 7000;
app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});
