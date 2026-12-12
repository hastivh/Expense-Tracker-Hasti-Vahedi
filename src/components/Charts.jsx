import React from 'react';
import { useSelector } from 'react-redux';
import {
    PieChart, Pie, Cell, LineChart, Line,
    XAxis, YAxis, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

function Charts() {
    const transactions = useSelector((state) => state.expense.transactions);

    const pieData = [];

    transactions.forEach((t) => {
        if (t.type === 'expense') {
            const existing = pieData.find((item) => item.name === t.category);

            if (existing) {
                existing.value += t.amount;
            } else {
                pieData.push({
                    name: t.category,
                    value: t.amount
                });
            }
        }
    });

    const lineData = [];

    transactions.forEach((t) => {
        let day = lineData.find((item) => item.date === t.date);

        if (!day) {
            day = {
                date: t.date,
                income: 0,
                expense: 0
            };

            lineData.push(day);
        }

        if (t.type === 'income') {
            day.income += t.amount;
        } else {
            day.expense += t.amount;
        }
    });

    lineData.sort((a, b) => a.date.localeCompare(b.date));

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28DFF'];

    return (
        <div className="bg-white p-4 rounded shadow mb-4">
            <h3 className="font-bold text-lg mb-4">Expense Analysis</h3>

            <div className="grid grid-cols-1 gap-4">

                <div>
                    <p className="text-center font-bold mb-2 text-sm">
                        Expenses by Category
                    </p>

                    {pieData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={60}
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell
                                            key={index}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-sm text-gray-500 text-center">
                            No expenses to show.
                        </p>
                    )}
                </div>

                <div>
                    <p className="text-center font-bold mb-2 text-sm">
                        Income and Expense Trend
                    </p>

                    {lineData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={220}>
                            <LineChart data={lineData}>
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Legend />

                                <Line
                                    type="linear"
                                    dataKey="income"
                                    stroke="green"
                                    strokeWidth={2}
                                />

                                <Line
                                    type="linear"
                                    dataKey="expense"
                                    stroke="red"
                                    strokeWidth={2}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-sm text-gray-500 text-center">
                            No data to show.
                        </p>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Charts;