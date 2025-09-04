import React, { useState, useContext } from "react";
import { FloatingLabel } from "flowbite-react";
import { loginUser } from "../repository/userRepository";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const LoginPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await loginUser({ username, password });

            await login(response.user, response.token);

            navigate("/");
        } catch {
            setError("Invalid credentials. Try again.");
        }
    };

    return (
        <div className="flex-1 flex items-center justify-center bg-gradient-to-r from-blue-500 to-blue-400 p-4 sm:p-6">
            <form
                className="bg-white backdrop-blur-lg px-6 py-8 sm:px-8 sm:py-10 rounded-2xl shadow-2xl max-w-md w-full flex flex-col gap-5"
                onSubmit={handleLogin}
            >
                <h2 className="text-center text-2xl font-bold text-blue-900 mb-2">
                    Welcome Back 👋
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
                    Login
                </button>

                {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            </form>
        </div>
    );
};

export default LoginPage;
