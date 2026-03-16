"use client";

import React, { useEffect, useState } from "react";
import { getTickets, createTicket, updateTicket, deleteTicket } from "../../services/tickets";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";

export default function TicketsPage() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [tickets, setTickets] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("LOW");
    const [editingId, setEditingId] = useState<number | null>(null);

    const fetchTickets = async () => {
        try {
            const data = await getTickets();
            setTickets(data);
        } catch (err) {
            console.error("Failed to fetch tickets", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!authLoading) {
            if (!user) {
                router.push("/login");
            } else {
                fetchTickets();
            }
        }
    }, [user, authLoading, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (title.length < 5) {
            alert("Title must be at least 5 characters long.");
            return;
        }
        if (description.length < 10) {
            alert("Description must be at least 10 characters long.");
            return;
        }

        try {
            const ticketData = { title, description, priority };
            if (editingId) {
                await updateTicket(editingId, ticketData);
                alert("Ticket updated!");
            } else {
                await createTicket(ticketData);
                alert("Ticket created!");
            }
            setTitle("");
            setDescription("");
            setPriority("LOW");
            setEditingId(null);
            fetchTickets();
        } catch (err: any) {
            console.error("Operation failed:", err.response?.data || err.message);
            alert("Operation failed: " + JSON.stringify(err.response?.data || err.message));
        }
    };

    const handleEdit = (ticket: any) => {
        setEditingId(ticket.id);
        setTitle(ticket.title);
        setDescription(ticket.description);
        setPriority(ticket.priority || "LOW");
    };

    const handleDelete = async (id: number) => {
        if (confirm("Delete this ticket?")) {
            try {
                await deleteTicket(id);
                fetchTickets();
            } catch (err) {
                alert("Delete failed");
            }
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ padding: "20px" }}>
            <h1>Tickets Management</h1>

            <form onSubmit={handleSubmit} style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px" }}>
                <h3>{editingId ? "Edit Ticket" : "Create New Ticket"}</h3>
                <input
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    style={{ display: "block", marginBottom: "10px", width: "100%" }}
                />
                <textarea
                    placeholder="Description (min 10 chars)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    style={{ display: "block", marginBottom: "10px", width: "100%" }}
                />
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    style={{ display: "block", marginBottom: "10px", width: "100%" }}
                >
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                </select>
                <button type="submit">{editingId ? "Update" : "Create"}</button>
                {editingId && <button type="button" onClick={() => { setEditingId(null); setTitle(""); setDescription(""); }}>Cancel</button>}
            </form>

            <table border={1} style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tickets.map((t) => (
                        <tr key={t.id}>
                            <td>{t.id}</td>
                            <td>{t.title}</td>
                            <td>{t.status}</td>
                            <td>
                                <button onClick={() => handleEdit(t)}>Edit</button>
                                {user?.role === "MANAGER" && (
                                    <button onClick={() => handleDelete(t.id)} style={{ marginLeft: "10px", color: "red" }}>Delete</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
