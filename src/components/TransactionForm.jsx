import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTransactionAction, addCategoryAction } from '../redux/actions';
function TransactionForm() {
    const dispatch = useDispatch();
    const categories = useSelector((state) => state.expense.categories);


    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('expense');
    const [category, setCategory] = useState('Food');
    const [date, setDate] = useState('');
    const [newCategory, setNewCategory] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
       if (!title.trim() || !amount || !date || Number(amount) <= 0) {
    alert("Please enter valid information");
    return;
}

        const newTransaction = {
            id: Date.now(),
            title: title,
            amount: Number(amount),
            type: type,
            category: category,
            date: date
        };

        dispatch(addTransactionAction(newTransaction)); 
        
        setTitle('');
        setAmount('');
        setDate('');
    };

    const handleAddCategory = () => {
    if (!newCategory.trim()) {
        alert("Enter a category name");
        return;
    }

    if (categories.includes(newCategory.trim())) {
        alert("Category already exists");
        return;
    }

    dispatch(addCategoryAction(newCategory.trim()));
    setNewCategory('');
};

    return (
        <div className="bg-white p-4 rounded shadow mb-4">
            <h3 className="font-bold text-lg mb-2">Add Transaction</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="border p-2 rounded" />
                <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} className="border p-2 rounded" />
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border p-2 rounded" />
                
                <select value={type} onChange={(e) => setType(e.target.value)} className="border p-2 rounded">
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>

                <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded">
                    {categories.map((cat, index) => (
                        <option key={index} value={cat}>{cat}</option>
                    ))}
                </select>

                <button type="submit" className="bg-blue-600 text-white p-2 rounded mt-2">Add</button>
            </form>

            <div className="mt-4 border-t pt-4">
                <p className="text-sm mb-1">Add New Category:</p>
                <div className="flex gap-2">
                    <input type="text" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="border p-2 rounded w-full" />
                    <button type="button" onClick={handleAddCategory} className="bg-gray-600 text-white px-4 rounded">Add</button>
                </div>
            </div>
        </div>
    );
}

export default TransactionForm;