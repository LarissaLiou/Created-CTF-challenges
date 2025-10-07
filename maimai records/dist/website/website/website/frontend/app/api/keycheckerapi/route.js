import { NextResponse } from 'next/server';

/**
 * @param {Request} request 
 */
export async function POST(request) {
    try {
        const clientFormData = await request.formData();
        const submittedKey = clientFormData.get('key');

        if (!submittedKey) {
            return NextResponse.json({ error: "Key is required." }, { status: 400 });
        }

        const backendUrl = 'http://backend:5000/keychecker';
        
        const backendFormData = new URLSearchParams();
        backendFormData.append('key', submittedKey);

        const backendResponse = await fetch(backendUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: backendFormData.toString(),
        });

        const backendData = await backendResponse.json();
        return NextResponse.json(backendData, { status: backendResponse.status });

    } catch (error) {
        console.error("Error forwarding request to backend:", error);
        return NextResponse.json(
            { error: "Failed to communicate with the backend service." },
            { status: 502 }
        );
    }
}