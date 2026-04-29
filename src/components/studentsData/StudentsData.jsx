"use client";

import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Button } from "@mui/material";
import StudentForm from "./StudentForm";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { DownloadPDF } from "./DownloadPDF";
import { DownloadCard } from "./DownloadCard";
import { PrintCard } from "./PrintCard"
import { useSnackbar } from "../../hooks/useSnackbar";
import { FaEdit, FaTrash, FaDownload, FaIdCard, FaPrint } from "react-icons/fa";
import { Tooltip, IconButton } from "@mui/material";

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
  width: 200, 
  renderCell: (params) => (
    <div className="flex gap-1">
      
      <Tooltip title="Edit">
        <IconButton
          color="primary"
          onClick={() => {
            setSelectedStudent(params.row);
            setShowForm(true);
          }}
        >
          <FaEdit size={16} />
        </IconButton>
      </Tooltip>

      <Tooltip title="Delete">
        <IconButton
          color="error"
          onClick={() => handleDelete(params.row.id)}
        >
          <FaTrash size={16} />
        </IconButton>
      </Tooltip>

      <Tooltip title="Download Certificate">
        <IconButton
          color="success"
          onClick={() => DownloadPDF(params.row)}
        >
          <FaDownload size={16} />
        </IconButton>
      </Tooltip>

      <Tooltip title="Download Card">
        <IconButton
          color="secondary"
          onClick={() => DownloadCard(params.row)}
        >
          <FaIdCard size={16} />
        </IconButton>
      </Tooltip>

      <Tooltip title="Print Card">
        <IconButton
          color="default"
          onClick={() => PrintCard(params.row)}
        >
          <FaPrint size={16} />
        </IconButton>
      </Tooltip>

    </div>
  ),
}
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
