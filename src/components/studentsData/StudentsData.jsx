"use client";

import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Button } from "@mui/material";
import StudentForm from "./StudentForm";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { DownloadPDF } from "./DownloadPDF";
import { DownloadCard } from "./DownloadCard";
import { useSnackbar } from "../../hooks/useSnackbar";

export default function StudentsData() {
  const showSnackbar = useSnackbar();
  const [showForm, setShowForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["students"],
    queryFn: async () => {
      try {
        const res = await axios.get("/api/admin/students");
        return res.data.students.map((student, index) => ({
          ...student,
          id: student._id,
          sno: index + 1,
        }));
      } catch (err) {
        showSnackbar("Failed to fetch students", "error");
        return [];
      }
    },
  });

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/admin/students/${id}`);
      showSnackbar("Student deleted successfully", "success");
      refetch(); // now accessible
    } catch (err) {
      showSnackbar("Failed to delete student", "error");
      console.error("Delete failed", err);
    }
  };

  const columns = [
    {
      field: "sno",
      headerName: "S.No",
      width: 80,
    },
    { field: "id", headerName: "ID", width: 150 },
    { field: "fullName", headerName: "Full Name", width: 180 },
    { field: "certificateNo", headerName: "Certificate No", width: 130 },
    { field: "courseName", headerName: "Course Name", width: 150 },
    { field: "date", headerName: "Date", width: 150 },
    { field: "cnic", headerName: "CNIC/Passport No", width: 180 },
    { field: "institute", headerName: "Institute", width: 150 },
    {
      field: "actions",
      headerName: "Actions",
      width: 430,
      renderCell: (params) => (
        <div className="space-x-2">
          <Button
            variant="contained"
            size="small"
            color="primary"
            onClick={() => {
              setSelectedStudent(params.row); // pass student to edit
              setShowForm(true); // show the form
            }}
          >
            Edit
          </Button>
          <Button
            variant="contained"
            size="small"
            color="error"
            onClick={() => handleDelete(params.row.id)}
          >
            Delete
          </Button>
          <Button
            variant="contained"
            size="small"
            color="success"
            onClick={() => DownloadPDF(params.row)}
          >
            Download Certificate
          </Button>

          <Button
            variant="contained"
            size="small"
            color="secondary"
            onClick={() => DownloadCard(params.row)}
          >
            Download Card
          </Button>

          <Button
            variant="contained"
            size="small"
            color="secondary"
            onClick={() => DownloadCard(params.row)}
          >
            Download Card
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-white relative p-6 rounded shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold"></h2>
        <Button
          variant="contained"
          color="primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close Form" : "Add New Student"}
        </Button>
      </div>

      {showForm && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 bg-white border border-gray-300 p-6 rounded-lg shadow-lg w-[90%] max-w-[600px]">
          <StudentForm
            onSuccess={() => {
              showSnackbar("Student record saved successfully", "success");
              setShowForm(false);
              setSelectedStudent(null); // clear after edit
              refetch();
            }}
            onCancel={() => {
              setShowForm(false);
              setSelectedStudent(null);
            }}
            defaultValues={selectedStudent}
          />
        </div>
      )}

      <div style={{ height: 600, width: "100%" }}>
        <DataGrid
          rows={data || []}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10]}
          loading={isLoading}
          disableSelectionOnClick
        />
      </div>
    </div>
  );
}
