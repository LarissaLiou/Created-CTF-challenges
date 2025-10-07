import { NextResponse } from 'next/server';

/**
 * @param {Request} request 
 * @param {object} context 
 */
export async function GET(request, context) {
    try {
       const { searchParams } = new URL(request.url);
        const searchField = searchParams.get('field');
        const query = searchParams.get('query');
        
        const backendUrl = `http://backend:5000/search/${searchField}?query=${encodeURIComponent(query)}`;

        const backendResponse = await fetch(backendUrl, {
            method: 'GET',
        });

        const backendData = await backendResponse.json();

        return NextResponse.json(backendData, { status: backendResponse.status });

    } catch (error) {
        console.error("API Proxy Error:", error);
        return NextResponse.json(
            { message: "Failed to communicate with the backend service." },
            { status: 502 }
        );
    }
}