import React from 'react';
import { AlertTriangle } from 'lucide-react';

const Error = ({ message }) => {
    return (
        <div className="flex flex-col justify-center items-center h-64 text-red-500">
            <AlertTriangle className="h-12 w-12 mb-4" />
            <p className="text-xl font-semibold">Error loading data</p>
            <p className="text-gray-400 mt-2">{message}</p>
        </div>
    );
};

export default Error;
