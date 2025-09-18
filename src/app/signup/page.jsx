"use client";

import React, { useState } from "react";
import { TextField, Button, CircularProgress } from "@mui/material";
import axios from "axios";
import { useSnackbar } from "@/hooks/useSnackbar";
import { useRouter } from "next/navigation";

export default function SubAdminSignup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const showSnackbar = useSnackbar();
  const router = useRouter();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("/api/signup", {
        email,
        password,
      });

      if (res.data.success) {
        showSnackbar("Sub-admin created successfully", "success");
        setEmail("");
        setPassword("");
        router.push("/admin/login"); // after signup go to login
      } else {
        showSnackbar(res.data.message || "Signup failed", "error");
      }
    } catch (err) {
      showSnackbar("Error creating sub-admin", "error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSignup}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm"
      >
        <h2 className="text-xl font-semibold mb-4 text-center">
          Sub-Admin Signup
        </h2>

        <TextField
          label="Email"
          type="email"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          className="mt-4"
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Signup"}
        </Button>
      </form>
    </div>
  );
}
