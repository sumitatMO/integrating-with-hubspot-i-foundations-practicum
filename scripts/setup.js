// One-time setup: creates the "Projects" custom object (3 properties, associated with contacts)
// in your developer test account, adds 3 sample records, and prints the values you need.
// Usage: put PRIVATE_APP_ACCESS in .env, then run `npm run setup`.
require('dotenv').config();
const axios = require('axios');

const hubspot = axios.create({
  baseURL: 'https://api.hubapi.com',
  headers: {
    Authorization: `Bearer ${process.env.PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
  }
});

const schema = {
  name: 'projects',
  labels: { singular: 'Practicum Project', plural: 'Practicum Projects' },
  primaryDisplayProperty: 'name',
  requiredProperties: ['name'],
  searchableProperties: ['name', 'client'],
  secondaryDisplayProperties: ['client', 'status'],
  associatedObjects: ['CONTACT'],
  properties: [
    { name: 'name', label: 'Name', type: 'string', fieldType: 'text' },
    { name: 'client', label: 'Client', type: 'string', fieldType: 'text' },
    { name: 'status', label: 'Status', type: 'string', fieldType: 'text' }
  ]
};

const samples = [
  { name: 'Website Redesign', client: 'Acme Corp', status: 'In progress' },
  { name: 'CRM Migration', client: 'Globex', status: 'Planned' },
  { name: 'Mobile App Launch', client: 'Initech', status: 'Completed' }
];

async function findExisting() {
  const { data } = await hubspot.get('/crm-object-schemas/v3/schemas');
  return data.results.find((s) => s.name === schema.name);
}

(async () => {
  try {
    let objectSchema = await findExisting();
    if (objectSchema) {
      console.log('Custom object "projects" already exists, reusing it.');
    } else {
      const { data } = await hubspot.post('/crm-object-schemas/v3/schemas', schema);
      objectSchema = data;
      console.log('Created custom object "projects".');
    }
    const objectTypeId = objectSchema.objectTypeId;

    for (const properties of samples) {
      await hubspot.post(`/crm/v3/objects/${objectTypeId}`, { properties });
    }
    console.log(`Added ${samples.length} sample records.`);

    const { data: account } = await hubspot.get('/account-info/v3/details');
    const portalId = account.portalId;

    console.log('\nDone. Next steps:');
    console.log(`1. In .env set: CUSTOM_OBJECT_TYPE=${objectTypeId}`);
    console.log('2. Paste this link into README.md:');
    console.log(`   https://app.hubspot.com/contacts/${portalId}/objects/${objectTypeId}/views/all/list`);
  } catch (error) {
    console.error('Setup failed:', error.response ? JSON.stringify(error.response.data, null, 2) : error.message);
    process.exit(1);
  }
})();
