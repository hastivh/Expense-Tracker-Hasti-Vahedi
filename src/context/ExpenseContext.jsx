import React, { createContext, useState } from 'react';

export const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');
    const [filterCategory, setFilterCategory] = useState('all');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    return (
        <ExpenseContext.Provider value={{
            searchTerm, setSearchTerm,
            filterType, setFilterType,
            filterCategory, setFilterCategory,
            startDate, setStartDate,
            endDate, setEndDate
        }}>
            {children}
        </ExpenseContext.Provider>
    );
}