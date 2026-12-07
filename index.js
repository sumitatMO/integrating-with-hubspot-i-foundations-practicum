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
app.get('/', async (req, res) => {
  try {
    const records = [];
    let after;
    do {
      const { data } = await hubspot.get(`/crm/v3/objects/${OBJECT_TYPE}`, {
        params: { properties: PROPERTIES.join(','), limit: 100, after }
      });
      records.push(...data.results);
      after = data.paging && data.paging.next ? data.paging.next.after : undefined;
    } while (after);

    res.render('homepage', {
      title: 'Projects | Integrating With HubSpot I Practicum',
      records
    });
  } catch (error) {
    console.error(error.response ? error.response.data : error.message);
    res.status(500).send('Could not load records from HubSpot. Check the server log.');
  }
});

// ROUTE 2 - Render the form used to create a new custom object record.
app.get('/update-cobj', (req, res) => {
  res.render('updates', {
    title: 'Update Custom Object Form | Integrating With HubSpot I Practicum'
  });
});

// ROUTE 3 - Create a new custom object record from the form data, then go back to the homepage.
app.post('/update-cobj', async (req, res) => {
  const properties = {
    name: (req.body.name || '').trim(),
    client: (req.body.client || '').trim(),
    status: (req.body.status || '').trim()
  };

  if (!properties.name) {
    return res.status(400).send('Name is required. <a href="/update-cobj">Go back</a>');
  }

  try {
    await hubspot.post(`/crm/v3/objects/${OBJECT_TYPE}`, { properties });
    res.redirect('/');
  } catch (error) {
    console.error(error.response ? error.response.data : error.message);
    res.status(500).send('Could not create the record in HubSpot. Check the server log.');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
