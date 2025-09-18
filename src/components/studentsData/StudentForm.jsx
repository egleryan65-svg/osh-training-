"use client";

import React, { useEffect } from "react";
import { Button } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { studentSchema } from "@/types/studentsCertificateSchema";
import { useMutation } from "@tanstack/react-query";
import axios from 'axios'

export default function StudentForm({ onSuccess, onCancel, defaultValues }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentSchema),
    defaultValues,
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues); // populate form for editing
    }
  }, [defaultValues, reset]);

  const mutation = useMutation({
    mutationFn: (data) =>
      defaultValues
        ? axios.put(`/api/admin/students/${defaultValues.id}`, data)
        : axios.post("/api/admin/students", data),
    onSuccess: () => {
      reset();
      onSuccess();
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register("fullName")}
        placeholder="Full Name"
        className="w-full border px-5 py-2 h-[60px] mb-3 rounded-lg"
      />
      {errors.fullName && (
        <p className="text-red-500">{errors.fullName.message}</p>
      )}

      <input
        {...register("certificateNo")}
        type="number"
        placeholder="Certificate No"
        className="w-full border px-5 py-2 h-[60px] mb-3 rounded-lg"
      />
      {errors.certificateNo && (
        <p className="text-red-500">{errors.certificateNo.message}</p>
      )}

      <input
        {...register("courseName")}
        placeholder="Course Name"
        className="w-full border px-5 py-2 h-[60px] mb-3 rounded-lg"
      />
      {errors.courseName && (
        <p className="text-red-500">{errors.courseName.message}</p>
      )}

      <input
        {...register("date")}
        type="date"
        className="w-full border px-5 py-2 h-[60px] mb-3 rounded-lg"
      />
      {errors.date && <p className="text-red-500">{errors.date.message}</p>}

      <input
        {...register("cnic")}
        placeholder="CNIC/Passport No"
        className="w-full border px-5 py-2 h-[60px] mb-3 rounded-lg"
      />
      {errors.cnic && <p className="text-red-500">{errors.cnic.message}</p>}

      <input
        {...register("institute")}
        placeholder="institute Name"
        className="w-full border px-5 py-2 h-[60px] mb-3 rounded-lg"
      />
      {errors.institute && <p className="text-red-500">{errors.institute.message}</p>}

      <div className="flex justify-end gap-3">
        <Button onClick={onCancel} variant="outlined" color="secondary">
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          color="success"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Submitting..." : "Submit"}
        </Button>
      </div>
    </form>
  );
}
