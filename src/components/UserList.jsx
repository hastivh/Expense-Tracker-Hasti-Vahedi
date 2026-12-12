import React, { Fragment } from 'react';

function UserList(props) {
    const users = props.users;

    return (
        <div className="p-4 max-w-2xl">
            <h2 className="mb-6 text-slate-800 font-bold text-xl">User List</h2>
            
            <div className="p-2 bg-white rounded-lg grid grid-cols-3 text-slate-700 font-bold border mb-2">
                <span className="text-center">Name</span>
                <span className="text-center">Age</span>
                <span className="text-center">City</span>
            </div>

            <div className="grid grid-cols-3 p-2 items-center">
                {users.map(function(user) {
                    return (
                        <Fragment key={user.id}>
                            <div className="py-3 px-2 text-sm text-gray-600 text-center border-b">
                                {user.name}
                            </div>
                            <div className="py-3 px-2 text-sm text-gray-600 text-center border-b">
                                {user.age}
                            </div>
                            <div className="py-3 px-2 text-sm text-gray-600 text-center border-b">
                                {user.city}
                            </div>
                        </Fragment>
                    )
                })}
            </div>
        </div>
    );
}

export default UserList;