'use client'; 

import { useState } from 'react';
import NavBar from '../../components/nav/page.js';

export default function RecordsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [records, setRecords] = useState([]);
    const [error, setError] = useState(null);
    const [searchField, setSearchField] = useState('song');

    const fetchRecords = async (query) => {
        try {
            const response = await fetch(`../api/searchapi?field=${searchField}&query=${encodeURIComponent(query)}`);
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message);
            }
            const data = await response.json();
            setRecords(data);
        } catch (e) {
            console.error("Failed to fetch records:", e);
            setError(e.message);
            setRecords([]);
        } finally {
        }
    };

    const handleSearchSubmit = (event) => {
        event.preventDefault();
        setError(null);
        setRecords([]);
        fetchRecords(searchTerm);
    };

    return (
        <div className='my-4 mx-5 pt-16'>
            <div className="container mx-auto">
                <form onSubmit={handleSearchSubmit} className='w-full max-w-lg mx-auto mb-8 flex flex-row justify-center'>
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search player name..."
                        className='text-center border-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500 p-2 flex-grow'
                    />
                    <select
                        value={searchField}
                        onChange={(e) => setSearchField(e.target.value)}
                        className='text-center border-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md p-2 h-[42px] w-full sm:w-auto mx-3 block'
                    >
                        <option value="song">Song Name</option>
                        <option value="name">Player Name</option>
                    </select>
                    <button
                        type="submit"
                        className='border-2 border-blue-500 bg-blue-500 text-white hover:bg-blue-600 rounded-md px-4 py-2 transition-colors'
                    >
                        Search
                    </button>
                </form>

                {error && <p className="text-center text-red-500">Error: {error}</p>}

                {!error && records.length > 0 && (
                    <div className="overflow-x-auto shadow-md rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Name
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Song
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Score
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {records.map((record) => (
                                    <tr key={record._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {record.name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {record.song}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {record.score}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
            <NavBar />
        </div>
    );
}