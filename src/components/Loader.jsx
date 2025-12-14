import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = () => {
    return (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="h-12 w-12 text-red-500 animate-spin" />
        </div>
    );
};

export default Loader;
