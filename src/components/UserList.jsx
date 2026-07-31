import React from 'react'

function UserList({ user }) {
    return (
        <div>
            <div>
                id: {user.id}
                name: {user.name}
                username: {user.username}
            </div>
        </div>
    )
}

export default UserList