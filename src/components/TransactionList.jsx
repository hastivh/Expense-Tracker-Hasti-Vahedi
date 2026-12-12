import React, { useContext } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteTransactionAction } from '../redux/actions';
import { ExpenseContext } from '../context/ExpenseContext';
function TransactionList() {
    const dispatch = useDispatch();
    const transactions = useSelector((state) => state.expense.transactions);
    const categories = useSelector((state) => state.expense.categories);

const {
    searchTerm, setSearchTerm,
    filterType, setFilterType,
    filterCategory, setFilterCategory,
    startDate, setStartDate,
    endDate, setEndDate
} = useContext(ExpenseContext);

const exportCSV = () => {
    if (transactions.length === 0) {
        alert("No transactions to export");
        return;
    }

    let csvData = [];

    csvData.push(["Title", "Amount", "Type", "Category", "Date"]);

    transactions.forEach((t) => {
        csvData.push([
            t.title,
            t.amount,
            t.type,
            t.category,
            t.date
        ]);
    });

    const csvContent = "\uFEFF" + csvData.map(row =>
        row.map(item => `"${String(item).replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const file = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");
    const url = URL.createObjectURL(file);

    link.href = url;
    link.download = "Expense-Tracker.csv";
    link.click();

    URL.revokeObjectURL(url);
};
    let filteredTransactions = transactions;

    if (searchTerm !== '') {
        filteredTransactions = filteredTransactions.filter(t =>
            t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            String(t.amount).includes(searchTerm)
        );
    }

    if (filterType !== 'all') {
        filteredTransactions = filteredTransactions.filter(t => t.type === filterType);
    }

    if (filterCategory !== 'all') {
        filteredTransactions = filteredTransactions.filter(t => t.category === filterCategory);
    }

    if (startDate !== '') {
        filteredTransactions = filteredTransactions.filter(t => t.date >= startDate);
    }

    if (endDate !== '') {
        filteredTransactions = filteredTransactions.filter(t => t.date <= endDate);
    }

    return (
        <div className="bg-white p-4 rounded shadow mb-4">
            <h3 className="font-bold text-lg mb-2">Transactions</h3>
            <button
    onClick={exportCSV}
    className="bg-green-600 text-white px-4 py-2 rounded text-sm mb-3 w-full"
>
    Export CSV
</button>
            <div className="flex flex-col gap-2 mb-3">

                <input
                    type="text"
                    placeholder="Search by title or amount..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border p-2 rounded w-full text-sm"
                />

                <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="border p-2 rounded text-sm"
                >
                    <option value="all">All Types</option>
                    <option value="expense">Expenses</option>
                    <option value="income">Incomes</option>
                </select>

                <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="border p-2 rounded text-sm"
                >
                    <option value="all">All Categories</option>

                    {categories.map((cat, index) => (
                        <option key={index} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>

                <label className="text-sm">From:</label>

                <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="border p-2 rounded text-sm"
                />

                <label className="text-sm">To:</label>

                <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="border p-2 rounded text-sm"
                />

            </div>

            {filteredTransactions.length === 0 ? (
                <p className="text-gray-500">No transactions found.</p>
            ) : (
                <ul>
                    {filteredTransactions.map((t) => (
                        <li key={t.id} className="flex justify-between items-center border-b p-2">
                            <div>
                                <span className="font-bold">{t.title}</span>

                                <span className="text-sm text-gray-500 ml-2">
                                    ({t.category})
                                </span>

                                <br />

                                <span className={t.type === 'income' ? 'text-green-600' : 'text-red-600'}>
                                    {t.type === 'income' ? '+' : '-'}${t.amount}
                                </span>

                                <span className="text-xs text-gray-400 ml-2">
                                    {t.date}
                                </span>
                            </div>

                            <button
                                onClick={() => dispatch(deleteTransactionAction(t.id))}
                                className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default TransactionList;