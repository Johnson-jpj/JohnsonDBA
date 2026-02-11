const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const db = require('./db.js');
const app = express();
const port = 9000;  

const authRoute = require('./routes/auth_route.js');
const userRoute = require('./routes/user_route.js');
app.use(express.json());
app.use(cors(
  {
    origin: 'http://localhost:3000',
  }
));

app.use('/api/auth', authRoute);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});