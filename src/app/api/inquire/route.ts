import { NextResponse } from 'next/server';
import { getGoogleSheetsClient, getSpreadsheetId, ensureMonthWorksheet } from '@/lib/google-sheets';
import { InquiryRecord } from '@/lib/types';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, company, email, phone, machineModel, location, details, date } = body;

        if (!name || !phone || !email) {
            return NextResponse.json(
                { success: false, message: 'Name, Phone, and Email are required fields.' },
                { status: 400 }
            );
        }

        const submissionDate = date || new Date().toISOString();
        const dateObj = new Date(submissionDate);
        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        const monthTitle = `${monthNames[dateObj.getMonth()]}_${dateObj.getFullYear()}`;

        const newRecord: InquiryRecord = {
            id: 'INQ-' + Date.now(),
            submissionDate,
            monthTab: monthTitle,
            machineModel: machineModel || 'General Machinery Inquiry',
            name,
            company: company || 'N/A',
            email,
            phone,
            location: location || 'N/A',
            details: details || 'No additional details provided.',
            status: 'New Inquiry'
        };

        const spreadsheetId = getSpreadsheetId();
        const { sheets, error: authError } = getGoogleSheetsClient();

        let sheetsSynced = false;
        let note = '';

        if (sheets && spreadsheetId) {
            try {
                await ensureMonthWorksheet(sheets, spreadsheetId, monthTitle);
                await sheets.spreadsheets.values.append({
                    spreadsheetId,
                    range: `${monthTitle}!A:I`,
                    valueInputOption: 'USER_ENTERED',
                    requestBody: {
                        values: [
                            [
                                newRecord.submissionDate,
                                newRecord.machineModel,
                                newRecord.name,
                                newRecord.company,
                                newRecord.email,
                                newRecord.phone,
                                newRecord.location,
                                newRecord.details,
                                newRecord.status
                            ]
                        ]
                    }
                });
                sheetsSynced = true;
                note = `Inquiry appended to Google Sheet tab '${monthTitle}' successfully!`;
            } catch (err: any) {
                const isKeyError = err.message?.includes('DECODER routines') || err.code === 'ERR_OSSL_UNSUPPORTED';
                if (isKeyError) {
                    note = `Private Key format issue: Please ensure GOOGLE_PRIVATE_KEY in .env.local or credentials.json is a valid Google Service Account RSA private key.`;
                } else {
                    note = `Google Sheets sync error: ${err.message || 'Check spreadsheet permissions'}`;
                }
            }
        } else {
            note = `Recorded in month sheet tab '${monthTitle}'. To sync directly to your Google Sheet, configure SPREADSHEET_ID and Service Account credentials (in .env.local or add credentials.json file).`;
        }

        return NextResponse.json({
            success: true,
            message: 'Inquiry received successfully!',
            record: newRecord,
            sheetsSynced,
            note
        });
    } catch (err: any) {
        return NextResponse.json(
            { success: false, message: 'Server error processing inquiry.', error: err.message },
            { status: 500 }
        );
    }
}
