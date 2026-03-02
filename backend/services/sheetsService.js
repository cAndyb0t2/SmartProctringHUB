const { GoogleSpreadsheet } = require('google-spreadsheet');

let doc = null;

async function init() {
    if (doc) return doc;

    const sheetId = process.env.GOOGLE_SHEET_ID;
    if (!sheetId) throw new Error('GOOGLE_SHEET_ID not set in environment');

    doc = new GoogleSpreadsheet(sheetId);

    // Credentials can be provided as a JSON string or via two env vars
    let creds;
    if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
        creds = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
    } else if (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_PRIVATE_KEY) {
        creds = {
            client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
            private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n')
        };
    } else {
        throw new Error('Google service account credentials not provided');
    }

    await doc.useServiceAccountAuth(creds);
    await doc.loadInfo();
    return doc;
}

function getDoc() {
    if (!doc) throw new Error('Sheets service not initialized. Call init() first.');
    return doc;
}

async function getSheetByTitle(title) {
    const 
    d = getDoc();
    await d.loadInfo();
    return d.sheetsByTitle[title] || null;
}

module.exports = {
    init,
    getDoc,
    getSheetByTitle
};
