const express = require('express');
const app = express();
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
require('dotenv').config();

require('./config/google');

// Database connection
const dbconnect = require('./db');


const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());  

dbconnect();

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// Routes
const routes = require('./routes/routes');
app.use('/api', routes);


app.listen(port, () => {
console.log(`Server is running on http://127.0.0.1:${port}`);
});