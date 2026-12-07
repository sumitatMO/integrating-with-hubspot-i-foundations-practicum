# Welcome to the Integrating With HubSpot I: Foundations Practicum

This repository is for the Integrating With HubSpot I: Foundations course. This practicum is one of two requirements for receiving your Integrating With HubSpot I: Foundations certification. You must also take the exam and receive a passing grade (at least 75%).

To read the full directions, please go to the [practicum instructions](https://app.hubspot.com/academy/l/tracks/1092124/1093824/5493?language=en).

**Put your HubSpot developer test account custom objects URL link here:** https://app-eu1.hubspot.com/contacts/149940017/objects/2-257888766/views/all/list

___
## Tips:
- Commit to your repository often. Even if you make small tweaks to your code, it’s best to be committing to your repository frequently.
- The subject of the custom object is up to you. Feel free to get creative!
- Please create a test account and include your private app access token in your repo.
- Ensure you re-merge any working branches into the main branch.
- DO NOT ADD YOUR PRIVATE APP TOKEN TO YOUR REPOSITORY. 

## Pre-requisites:
- Using [Node](https://nodejs.org/en/download) and node packages
- Using [Express](https://expressjs.com/en/starter/installing.html)
- Using [Axios](https://axios-http.com/docs/intro)
- Using [Pug templating system](https://pugjs.org/api/getting-started.html)
- Using the command line
- Using [Git and GitHub](https://product.hubspot.com/blog/git-and-github-tutorial-for-beginners)

## Requirements
- All work must be your own. During the grading process we will check the revision history. Submissions that do not meet this requirement will not be considered.
- You must have at least two new routes in your index.js file and one new pug template for the homepage.
- You must create a developer test account and link to it in your README.md file. Submissions that do not meet this requirement will not be considered.

___
## This app

An Express + Pug app that reads and creates records of a custom object (properties `name`, `client`, `status`, associated with contacts) in a HubSpot developer test account, authenticated with a private app access token.

### Routes

| Route | What it does | Template |
| --- | --- | --- |
| `GET /` | Retrieves all records with their three properties and shows them in a table | `views/homepage.pug` |
| `GET /update-cobj` | Shows the form for creating a new record | `views/updates.pug` |
| `POST /update-cobj` | Creates the record in HubSpot, then redirects to `/` | — |

### Private app scopes

`crm.schemas.custom.read`, `crm.schemas.custom.write`, `crm.objects.custom.read`, `crm.objects.custom.write`

### Run locally

```bash
npm install
cp .env.example .env      # add your private app token to PRIVATE_APP_ACCESS
npm run setup             # creates the custom object + 3 sample records, prints CUSTOM_OBJECT_TYPE and the list-view URL
# put the printed CUSTOM_OBJECT_TYPE in .env (and the printed link at the top of this README)
npm start                 # http://localhost:3000
```

The access token is read from `.env`, which is git-ignored and must never be committed.
