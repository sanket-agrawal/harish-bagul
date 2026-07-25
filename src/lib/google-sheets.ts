import { google } from 'googleapis';
import fs from 'fs';
import path from 'path';

function sanitizePrivateKey(key: string): string {
    if (!key) return '';
    let cleanKey = key.trim();

    // Remove wrapping quotes if present
    if ((cleanKey.startsWith('"') && cleanKey.endsWith('"')) || (cleanKey.startsWith("'") && cleanKey.endsWith("'"))) {
        cleanKey = cleanKey.slice(1, -1);
    }

    // Check if the key is Base64-encoded (doesn't start with -----BEGIN)
    if (!cleanKey.startsWith('-----') && cleanKey.length > 100) {
        try {
            const decoded = Buffer.from(cleanKey, 'base64').toString('utf-8');
            if (decoded.includes('-----BEGIN') && decoded.includes('PRIVATE KEY')) {
                cleanKey = decoded;
            }
        } catch (e) {
            // Not valid base64, continue with original
        }
    }

    // Replace literal escaped \n with real line breaks
    cleanKey = cleanKey.replace(/\\n/g, '\n');

    return cleanKey;
}

export function getGoogleSheetsClient() {
    try {
        let clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
        let privateKey = process.env.GOOGLE_PRIVATE_KEY?.trim();

        // Remove wrapping quotes from env values
        if (clientEmail && clientEmail.startsWith('"') && clientEmail.endsWith('"')) {
            clientEmail = clientEmail.slice(1, -1);
        }

        // Fallback: Check for credentials.json in project root directory
        const credsPath = path.join(process.cwd(), 'credentials.json');
        if ((!clientEmail || !privateKey) && fs.existsSync(credsPath)) {
            try {
                const credsRaw = fs.readFileSync(credsPath, 'utf-8');
                const creds = JSON.parse(credsRaw);
                clientEmail = creds.client_email || clientEmail;
                privateKey = creds.private_key || privateKey;
            } catch (e) {
                console.error('Error reading credentials.json file:', e);
            }
        }

        if (!clientEmail || !privateKey) {
            return {
                sheets: null,
                clientEmail: null,
                error: 'Service Account credentials missing.'
            };
        }

        const formattedPrivateKey = sanitizePrivateKey(privateKey);

        // Final validation: ensure key has proper PEM structure
        if (!formattedPrivateKey.includes('-----BEGIN') || !formattedPrivateKey.includes('PRIVATE KEY')) {
            return {
                sheets: null,
                clientEmail: null,
                error: 'Private key is not a valid PEM-formatted RSA key.'
            };
        }

        const auth = new google.auth.JWT({
            email: clientEmail,
            key: formattedPrivateKey,
            scopes: ['https://www.googleapis.com/auth/spreadsheets']
        });

        const sheets = google.sheets({ version: 'v4', auth });
        return { sheets, clientEmail, error: null };
    } catch (err: any) {
        return { sheets: null, clientEmail: null, error: err.message || 'Authentication failed.' };
    }
}

export function getSpreadsheetId(): string | null {
    if (process.env.SPREADSHEET_ID && process.env.SPREADSHEET_ID.trim() !== '') {
        return process.env.SPREADSHEET_ID.trim();
    }
    const idFilePath = path.join(process.cwd(), 'spreadsheet_id.txt');
    if (fs.existsSync(idFilePath)) {
        try {
            return fs.readFileSync(idFilePath, 'utf-8').trim();
        } catch (e) {
            return null;
        }
    }
    return null;
}

export async function ensureMonthWorksheet(sheets: any, spreadsheetId: string, sheetTitle: string) {
    try {
        const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId });
        const sheetExists = spreadsheet.data.sheets?.some(
            (s: any) => s.properties?.title?.toLowerCase() === sheetTitle.toLowerCase()
        );

        if (!sheetExists) {
            await sheets.spreadsheets.batchUpdate({
                spreadsheetId,
                requestBody: {
                    requests: [
                        {
                            addSheet: {
                                properties: {
                                    title: sheetTitle,
                                    gridProperties: {
                                        rowCount: 500,
                                        columnCount: 10
                                    }
                                }
                            }
                        }
                    ]
                }
            });

            await sheets.spreadsheets.values.update({
                spreadsheetId,
                range: `${sheetTitle}!A1:I1`,
                valueInputOption: 'USER_ENTERED',
                requestBody: {
                    values: [
                        [
                            'Submission Date',
                            'Machine Model',
                            'Client Name',
                            'Company Name',
                            'Email Address',
                            'Phone Number',
                            'Location',
                            'Project Details',
                            'Status'
                        ]
                    ]
                }
            });
        }
        return true;
    } catch (err: any) {
        console.error('Error in ensureMonthWorksheet:', err);
        throw err;
    }
}
