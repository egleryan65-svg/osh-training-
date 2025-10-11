"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../types/loginSchema";
import { TextField, Button, Typography, CircularProgress } from "@mui/material";
import { useSnackbar } from "../../hooks/useSnackbar";

export default function AdminLogin() {
  const snackbar = useSnackbar();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const mutation = useMutation({
    mutationFn: async (data) => {
      const res = await axios.post("/api/login", data);
      return res.data;
    },
    onSuccess: (data) => {
      snackbar("Logged in successfully", "success");
      localStorage.setItem("role", data.role);
      localStorage.setItem("email", data.email);
      localStorage.setItem("userId", data.id);
      router.push("/admin/students");
    },
    onError: (error) => {
      const message = error.response?.data?.error || "Login failed";
      snackbar(message, "error");
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div className="max-w-md mx-auto mt-20 px-6 min-h-screen space-y-10">
      <Typography variant="h4" className="text-center font-semibold">
        Admin / Sub-admin Login
      </Typography>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <TextField
          {...register("email")}
          placeholder="Email"
          variant="outlined"
          fullWidth
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          {...register("password")}
          placeholder="Password"
          type="password"
          variant="outlined"
          fullWidth
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          disabled={mutation.isPending}
          startIcon={
            mutation.isPending ? (
              <CircularProgress size={20} color="inherit" />
            ) : null
          }
        >
          {mutation.isPending ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  );
}