import React, { useRef } from 'react';

function InputForm() {
    const inputRef = useRef(null);

    const handleClick = () => {
        if (inputRef.current) {
            console.log("value is :", inputRef.current.value);
        }
    };

    return (
        <div className="p-4 bg-white border border-gray-200 rounded-xl m-4 max-w-md">
            <h2 className="text-slate-800 mb-4 font-bold text-xl">Input without useState</h2>
            
            <div className="flex flex-col gap-3">
                <label htmlFor="text-input" className="text-sm font-bold text-slate-800">
                    Enter your text
                </label>
                
                <input
                    id="text-input"
                    ref={inputRef} 
                    type="text"
                    placeholder="Enter your text"
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none"
                />

                <button 
                    type="button" 
                    onClick={handleClick} 
                    className="mt-2 w-full py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                    log in console
                </button>
            </div>
        </div>
    );
}

export default InputForm;