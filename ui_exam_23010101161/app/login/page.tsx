"use client";

import { useState } from "react";
import api from "../services/api";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Login(){

  const router = useRouter();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const { login } = useAuth();

  const handleLogin = async () => {
    try {
      const res = await api.post("/api/Auth/login", {
        email,
        password
      });

      login(res.data);

      router.push("/modules/tickets");
    } catch (err: any) {
      console.error("Login failed:", err);
      const errorMsg = err.response?.data?.message || err.response?.data || err.message;
      alert(`Login failed: ${JSON.stringify(errorMsg)}`);
    }
  };

  return(

    <div>

      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>

  );
}