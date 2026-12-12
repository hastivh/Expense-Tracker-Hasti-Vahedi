import React from 'react';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { ExpenseProvider } from './context/ExpenseContext';

import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Charts from './components/Charts';

function App() {
    return (
        <Provider store={store}>
            <ExpenseProvider>
                <div className="min-h-screen bg-gray-100 p-8">
                    <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Expense Tracker</h1>
                    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div>
                            <TransactionForm />
                            <TransactionList />
                        </div>
                        <div>
                            <Charts />
                        </div>
                    </div>
                </div>
            </ExpenseProvider>
        </Provider>
    );
}

export default App;