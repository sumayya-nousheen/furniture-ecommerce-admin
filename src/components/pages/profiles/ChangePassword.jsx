import React from 'react'
import { Link } from 'react-router-dom'


export default function ChangePassword() {
    return (
        <div>
            <div className="bg-white rounded-md shadow p-8">

                <h2 className="text-2xl font-semibold mb-6">
                    Change Password
                </h2>

                <div className="mb-5">
                    <label className="font-semibold">
                        Current Password
                    </label>
                    <input
                        type="password"
                        placeholder="Current Password"
                        className="w-full border rounded-md p-3 mt-2"
                    />
                </div>

                <div className="mb-5">
                    <label className="font-semibold">
                        New Password
                    </label>
                    <input
                        type="password"
                        placeholder="New Password"
                        className="w-full border rounded-md p-3 mt-2"
                    />
                </div>

                <div className="mb-5">
                    <label className="font-semibold">
                        Confirm Password
                    </label>
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        className="w-full border rounded-md p-3 mt-2"
                    />
                </div>

                <button className="bg-purple-600 text-white px-6 py-3 rounded-md">
                    Update Password
                </button>

            </div>

        </div>
    )
}
