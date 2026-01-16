import { useEffect, useState, useRef } from 'react';

const Consumer = () => {
    const [messages, setMessages] = useState([]);
    const bottomRef = useRef(null);

    useEffect(() => {
        const eventSource = new EventSource('http://localhost:8080/api/stream');

        eventSource.onmessage = (event) => {
            const newMessage = event.data;
            setMessages((prev) => [...prev, newMessage]);
        };

        eventSource.onerror = (err) => {
            console.error('EventSource failed:', err);
            eventSource.close();
            // Simple reconnect logic could go here
        };

        return () => {
            eventSource.close();
        };
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 h-[400px] flex flex-col">
            <h2 className="text-2xl font-semibold mb-4 text-purple-400 flex items-center justify-between">
                Consumer <span className="text-xs bg-purple-900 text-purple-200 px-2 py-1 rounded-full">Live</span>
            </h2>
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                {messages.length === 0 ? (
                    <p className="text-gray-500 text-center mt-10">Waiting for events...</p>
                ) : (
                    messages.map((msg, index) => (
                        <div key={index} className="bg-gray-700 p-3 rounded-md border-l-4 border-purple-500 animate-fade-in">
                            <p className="text-gray-200 font-mono text-sm">{msg}</p>
                        </div>
                    ))
                )}
                <div ref={bottomRef} />
            </div>
        </div>
    );
};

export default Consumer;
