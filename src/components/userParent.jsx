import { useEffect, useState } from "react";
import { UserCard } from "./userChild";

export function User() {

    let [users, setUsers] = useState([]);
    let [loading, setLoading] = useState(true);
    let [error, setError] = useState(null);
    let [search, setSearch] = useState("");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch users");
                return res.json();
            })
            .then((data) => {
                setUsers(data);
                setLoading(false);
                console.log(data);
            })
            .catch((er) => {
                setError(er.message);
                setLoading(false);
            });

    }, []);

    useEffect(() => {
        document.body.style.background = "linear-gradient(135deg, #7590f9ff, #e283e7ff)";
        document.body.style.minHeight = "100vh";
        document.body.style.margin = 0;
        document.body.style.fontFamily = "Segoe UI, sans-serif";

        return () => {
            document.body.style.background = "";
        };
    }, []);


    let filteredUsers = users.filter((u) => {
        return u.name.toLowerCase().includes(search.toLowerCase());
    });

    if (loading) return <h2 style={{ textAlign: "center", marginTop: "40px" }}>Loading users...</h2>;
    if (error) return <h2 style={{ color: "red", fontWeight: "300", textAlign: "center", marginTop: "40px" }}>⚠ {error}</h2>


    return (

        <>

            <div style={{
                textAlign: "center",
                padding: "20px",
                borderRadius: "12px",
                marginBottom: "24px",
            }}>
                <h1 style={{ color: "#fdfbfbff", marginBottom: "16px" }}>User Profile</h1>

                <input type="text" placeholder="Search users by name..." onChange={(e) => setSearch(e.target.value)} value={search} style={{
                    padding: "10px 14px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    width: "60%",
                    maxWidth: "320px",
                    outline: "none",
                    fontSize: "1rem",
                    boxShadow: "0 1px 5px rgba(0,0,0,0.1)",
                }} />
            </div>

            <div style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "flex-start",
                gap: "12px",
                padding: "10px 20px",
            }}>
                {filteredUsers.length > 0 ? (
                    filteredUsers.map((u) => (
                        <UserCard
                            key={u.id}
                            name={u.name}
                            email={u.email}
                            city={u.address.city}
                        />
                    ))
                ) : (
                    <p style={{ textAlign: "center", color: "#800822ff", fontSize:"25px" , fontWeight:"600"}}>No users found.</p>
                )}
            </div>

        </>


    )
}