import { useState } from "react";
import axios from "axios";

export const UpdateProfile = () => {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [password, setPassword] = useState("");

    const updateUser = async () => {

        try {

            await axios.put(
                "http://localhost:3000/api/v1/user",
                {
                    firstName,
                    lastName,
                    password
                },
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            );
            localStorage.setItem("firstName", firstName);

            alert("✅ Profile Updated");

        } catch (error) {

            alert("❌ Update Failed");

        }
    };

    return (
        <div className="bg-slate-300 h-screen flex justify-center">

            <div className="mt-20 border p-6 rounded w-80 rounded-lg bg-white w-80 text-center p-2 h-max px-4">

                <h2 className="text-xl font-bold mb-4">
                    Update Profile
                </h2>

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="First Name"
                    onChange={(e) => setFirstName(e.target.value)}
                />

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Last Name"
                    onChange={(e) => setLastName(e.target.value)}
                />

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={updateUser}
                    className="bg-black text-white w-full py-2 rounded"
                >
                    Update
                </button>

            </div>

        </div>
    );
};