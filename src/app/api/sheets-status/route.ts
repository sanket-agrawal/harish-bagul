import { NextResponse } from 'next/server';
import { getGoogleSheetsClient } from '@/lib/google-sheets';

export async function GET() {
    const spreadsheetId = process.env.SPREADSHEET_ID;
    const { sheets, clientEmail, error } = getGoogleSheetsClient();

    return NextResponse.json({
        configured: Boolean(sheets && spreadsheetId),
        spreadsheetId: spreadsheetId || 'Not set',
        serviceAccountEmail: clientEmail || 'Not configured',
        error: error || (spreadsheetId ? null : 'SPREADSHEET_ID missing in environment variables')
    });
}
