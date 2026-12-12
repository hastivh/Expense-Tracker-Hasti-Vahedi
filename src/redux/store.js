import { configureStore } from '@reduxjs/toolkit';

const initialState = {
    transactions: JSON.parse(localStorage.getItem('transactions')) || [],
    categories: JSON.parse(localStorage.getItem('categories')) || [
        'Food',
        'Transport',
        'Bills',
        'Entertainment'
    ]
};

function expenseReducer(state = initialState, action) {

    if (action.type === 'ADD_TRANSACTION') {
        const newTransactions = [...state.transactions, action.payload];

        localStorage.setItem('transactions', JSON.stringify(newTransactions));

        return {
            ...state,
            transactions: newTransactions
        };
    }

    if (action.type === 'DELETE_TRANSACTION') {
        const newTransactions = state.transactions.filter(
            t => t.id !== action.payload
        );

        localStorage.setItem('transactions', JSON.stringify(newTransactions));

        return {
            ...state,
            transactions: newTransactions
        };
    }

    if (action.type === 'ADD_CATEGORY') {
        if (action.payload && !state.categories.includes(action.payload)) {

            const newCategories = [...state.categories, action.payload];

            localStorage.setItem('categories', JSON.stringify(newCategories));

            return {
                ...state,
                categories: newCategories
            };
        }
    }

    return state;
}

export const store = configureStore({
    reducer: {
        expense: expenseReducer
    }
});