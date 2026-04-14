import { useState, useEffect } from "react";

const API = "http://localhost:5000/api";

export default function App() {
    const [token, setToken] = useState("");
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // LOGIN
    const login = async () => {
        try {
            const res = await fetch(`${API}/Auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!data.token) {
                alert("Login gagal");
                return;
            }

            setToken(data.token);
        } catch (err) {
            console.error("LOGIN ERROR:", err);
            alert("Error login");
        }
    };

    // GET PROJECT
    const getProjects = async () => {
        if (!token) return;

        try {
            const res = await fetch(`${API}/Project`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) throw new Error("Gagal ambil project");

            const data = await res.json();
            setProjects(data);
        } catch (err) {
            console.error("PROJECT ERROR:", err);
        }
    };

    // GET TASK
    const getTasks = async () => {
        if (!token) return;

        try {
            const res = await fetch(`${API}/Task`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) throw new Error("Gagal ambil task");

            const data = await res.json();
            setTasks(data);
        } catch (err) {
            console.error("TASK ERROR:", err);
        }
    };

    // LOAD DATA SETELAH LOGIN
    useEffect(() => {
        if (token) {
            getProjects();
            getTasks();
        }
    }, [token]);

    return (
        <div style={{ padding: 20 }}>
            <h1>Task App 🚀</h1>

            {!token ? (
                <div>
                    <h3>Login</h3>
                    <input
                        placeholder="Email"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <br /><br />
                    <input
                        placeholder="Password"
                        type="password"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <br /><br />
                    <button onClick={login}>Login</button>
                </div>
            ) : (
                <div>
                    <button onClick={() => setToken("")}>Logout</button>

                    <h3>Projects</h3>
                    {projects.length === 0 ? (
                        <p>Tidak ada project</p>
                    ) : (
                        projects.map((p) => (
                            <div key={p.id}>{p.name}</div>
                        ))
                    )}

                    <h3>Tasks</h3>
                    {tasks.length === 0 ? (
                        <p>Tidak ada task</p>
                    ) : (
                        tasks.map((t) => (
                            <div key={t.id}>
                                {t.title} - {t.status}
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}