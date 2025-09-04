import React, { useState } from "react";
import { FloatingLabel } from "flowbite-react";
import { registerUser } from "../repository/userRepository";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await registerUser({ username, password, name, surname, email });
            navigate("/login");
        } catch {
            setError("Registration failed. Try again.");
        }
    };

    return (
        <div className="flex-1 flex items-center justify-center bg-gradient-to-r from-blue-500 to-blue-400 p-4 sm:p-6">
            <form
                className="bg-white backdrop-blur-lg px-6 py-8 sm:px-8 sm:py-10 rounded-2xl shadow-2xl max-w-md w-full flex flex-col gap-5"
                onSubmit={handleRegister}
            >
                <h2 className="text-center text-2xl font-bold text-blue-900 mb-2">
                    Create an Account 🧾
                </h2>

                <FloatingLabel
                    variant="standard"
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    classNameInput="text-blue-900 bg-white"
                    classNameLabel="text-blue-900 bg-white px-1"
                />

                <FloatingLabel
                    variant="standard"
                    label="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    classNameInput="text-blue-900 bg-white"
                    classNameLabel="text-blue-900 bg-white px-1"
                />

                <FloatingLabel
                    variant="standard"
                    label="Surname"
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                    required
                    classNameInput="text-blue-900 bg-white"
                    classNameLabel="text-blue-900 bg-white px-1"
                />

                <FloatingLabel
                    variant="standard"
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    classNameInput="text-blue-900 bg-white"
                    classNameLabel="text-blue-900 bg-white px-1"
                />

                <FloatingLabel
                    variant="standard"
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    classNameInput="text-blue-900 bg-white"
                    classNameLabel="text-blue-900 bg-white px-1"
                />

                <button
                    type="submit"
                    className="mt-4 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition duration-200"
                >
                    Register
                </button>

                {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            </form>
        </div>
    );
};

export default RegisterPage;
