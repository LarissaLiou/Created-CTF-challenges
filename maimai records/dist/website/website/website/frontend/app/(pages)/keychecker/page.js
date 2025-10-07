'use client';

import { useState } from 'react';
import NavBar from '../../components/nav/page.js';

export default function KeycheckPage() {
    const [keyInput, setKeyInput] = useState('');
    const [result, setResult] = useState({ message: '', type: '' });

    const handleSubmit = async (event) => {
        event.preventDefault();
        setResult({ message: '', type: '' });

        if (!keyInput.trim()) {
            setResult({ message: 'Key cannot be empty.', type: 'error' });
            return;
        }

        try {
            const formData = new URLSearchParams();
            formData.append('key', keyInput);

            const response = await fetch('../api/keycheckerapi', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData.toString(),
            });

            const data = await response.json();

            if (!response.ok) {
                setResult({ message: data.message || data.error || `Error: ${response.status}`, type: 'error' });
            } else {
                if (data.flag) {
                    setResult({ message: `Flag: ${data.flag}`, type: 'success' });
                } else if (data.error) {
                    setResult({ message: data.error, type: 'error' });
                } else {
                    setResult({ message: 'Received an unexpected response from the server.', type: 'error' });
                }
            }
        } catch (err) {
            console.error('Fetch error:', err);
            setResult({ message: 'Failed to connect to the server or an unexpected error occurred.', type: 'error' });
        }
    };

    const resultClasses = result.message
        ? `mt-5 p-3 text-center rounded-md border ${
              result.type === 'success'
                  ? 'bg-green-100 text-green-700 border-green-300'
                  : 'bg-red-100 text-red-700 border-red-300'
          }`
        : '';

    return (
        <div className="my-4 mx-5 pt-16">
            <div className="container mx-auto px-4">
                <div className="p-5 max-w-md mx-auto my-10 border border-gray-300 rounded-lg shadow-lg bg-white">
                    <h1 className="text-2xl font-semibold text-center mb-6 text-gray-700">Key Checker</h1>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="keyInput" className="block text-sm font-medium text-gray-700 mb-1">
                                Enter Key:
                            </label>
                            <input
                                type="text"
                                id="keyInput"
                                value={keyInput}
                                onChange={(e) => setKeyInput(e.target.value)}
                                placeholder="Enter your secret key"
                                className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
                        >
                            Submit Key
                        </button>
                    </form>

                    {result.message && (
                        <div className={resultClasses}>
                            {result.message}
                        </div>
                    )}
                </div>
            </div>
            <NavBar />
        </div>
    );
}