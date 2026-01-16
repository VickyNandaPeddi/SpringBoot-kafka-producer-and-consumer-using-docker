import { useState } from 'react';
import axios from 'axios';

const Producer = () => {
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('');

    const sendMessage = async () => {
        if (!message.trim()) return;
        try {
            await axios.post('http://localhost:8080/api/messages', message, {
                headers: { 'Content-Type': 'text/plain' }
            });
            setStatus('Message sent!');
            setMessage('');
            setTimeout(() => setStatus(''), 2000);
        } catch (error) {
            console.error(error);
            setStatus('Error sending message');
        }
    };

    return (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
            <h2 className="text-2xl font-semibold mb-4 text-blue-400">Producer</h2>
            <div className="flex flex-col gap-4">
                <textarea
                    className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                    rows="4"
                    placeholder="Enter event data..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <button
                    onClick={sendMessage}
                    className="w-full py-2 px-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold rounded-lg transition-transform transform hover:scale-105"
                >
                    Generate Event
                </button>
                {status && (
                    <p className={`text-sm text-center ${status.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>
                        {status}
                    </p>
                )}
            </div>
        </div>
    );
};

export default Producer;
