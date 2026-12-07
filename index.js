require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// The private app token lives in .env (git-ignored), never in source control.
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;
const OBJECT_TYPE = process.env.CUSTOM_OBJECT_TYPE; // e.g. 2-123456789
const PROPERTIES = ['name', 'client', 'status'];

const hubspot = axios.create({
  baseURL: 'https://api.hubapi.com',
  headers: {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
  }
});

// ROUTE 1 - Homepage: retrieve custom object records and render them in a table.

// ROUTE 2 - Render the form used to create a new custom object record.

// ROUTE 3 - Create a new custom object record from the form data, then go back to the homepage.

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
