# VIN Decoder

A responsive React application for decoding vehicle VIN codes using the public NHTSA vPIC API.

## Live Demo

Deployment link will be added after publishing the application.

## Features

- VIN code validation
- Vehicle information decoding through the NHTSA API
- Display of API messages and decoding errors
- History of the three most recent VIN requests
- Persistent history using localStorage
- Repeated decoding from the history list
- Searchable list of all NHTSA vehicle variables
- Separate page with details for each variable
- Loading, error, empty and not-found states
- Responsive layout for screen widths from 420px to 1440px
- Semantic HTML markup

## Routes

- `/` — VIN decoder and request history
- `/variables` — list of available vehicle variables
- `/variables/:variableId` — details of a specific variable

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- CSS
- NHTSA vPIC API
- localStorage

## API

The application uses the public NHTSA Vehicle Product Information Catalog API:

- VIN decoding: `/vehicles/decodevin/{vin}?format=json`
- Variables list: `/vehicles/getvehiclevariablelist?format=json`

## Local Installation

Clone the repository:

```bash
git clone https://github.com/dezzilion/vin-decoder.git
cd vin-decoder

Install dependencies:

npm install

Start the development server:

npm run dev

Open the URL displayed in the terminal, usually:

http://localhost:5173
Production Build

Create a production build:

npm run build

Preview the production build locally:

npm run preview
Code Quality

Run the linter:

npm run lint
Example VIN Codes
1FTFW1CT5DFC10312
JN1AZ4EH7DM430111
WDDGF3BB4DF968608
WVGEK9BP3CD010788
Author

Developed by dezzilion.

