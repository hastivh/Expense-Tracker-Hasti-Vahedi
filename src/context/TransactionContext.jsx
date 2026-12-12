import React, { createContext, useState } from 'react';

export const TransactionContext = createContext();

export function TransactionProvider({ children }) {
    const [tempTransactions, setTempTransactions] = useState([]);

    const addToTempList = (item) => {
        setTempTransactions([...tempTransactions, item]);
    };

    return (
        <TransactionContext.Provider value={{ tempTransactions, addToTempList }}>
            {children}
        </TransactionContext.Provider>
    );
}