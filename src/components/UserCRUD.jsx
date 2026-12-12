import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UserCRUD() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then(function(response) {
                setUsers(response.data); 
            })
            .catch(function(error) {
                console.log("Error fetching data:", error);
            });
    }, []); 

    const handleAddUser = (e) => {
        e.preventDefault(); 

        if (name === "" || email === "") {
            alert("Please fill both fields!");
            return;
        }

        const newUser = {
            id: Date.now(), 
            name: name,
            email: email
        };

        setUsers([newUser, ...users]); 

        setName('');
        setEmail('');
    };

    const handleDelete = (id) => {
        const updatedUsers = users.filter(function(user) {
            return user.id !== id;
        });
        setUsers(updatedUsers);
    };

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Users List (CRUD)</h2>

            {/* فرم اضافه کردن کاربر */}
            <form onSubmit={handleAddUser} className="mb-6 p-4 border border-gray-300 rounded bg-gray-50">
                <input 
                    type="text" 
                    placeholder="Name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-2 m-1 rounded w-full"
                />
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-2 m-1 rounded w-full"
                />
                <button type="submit" className="bg-blue-600 text-white p-2 mt-2 rounded w-full hover:bg-blue-700">
                    Add User
                </button>
            </form>

            {/* نمایش لیست کاربران */}
            <ul className="space-y-2">
                {users.map(function(user) {
                    return (
                        <li key={user.id} className="flex justify-between items-center p-3 border-b border-gray-200 bg-white shadow-sm">
                            <div>
                                <span className="font-bold">{user.name}</span> - <span className="text-gray-500 text-sm">{user.email}</span>
                            </div>
                            <button 
                                onClick={() => handleDelete(user.id)} 
                                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                            >
                                Delete
                            </button>
                        </li>
                    )
                })}
            </ul>
        </div>
    );
}

export default UserCRUD;