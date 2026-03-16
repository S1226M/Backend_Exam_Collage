// i went to write all the crud api for the ticket

import api from "./api";

export const getTickets = async () => {
    const res = await api.get("/api/Ticket");
    return res.data;
};

export const getTicketById = async (id: number) => {
    const res = await api.get(`/api/Ticket/${id}`);
    return res.data;
};

export const createTicket = async (ticket: any) => {
    const res = await api.post("/api/Ticket", ticket);
    return res.data;
};

export const updateTicket = async (id: number, ticket: any) => {
    const res = await api.put(`/api/Ticket/${id}`, ticket);
    return res.data;
};

export const deleteTicket = async (id: number) => {
    const res = await api.delete(`/api/Ticket/${id}`);
    return res.data;
};

