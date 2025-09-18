'use client';
import React, { useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import axios from 'axios';
import { Button } from '@mui/material';
import { useAdminAuth } from "@/hooks/useAdminAuth";
import {useSnackbar} from "../../../hooks/useSnackbar"

const Page = () => {

  const snackbar = useSnackbar();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useAdminAuth();

  const fetchContacts = async () => {
    try {
      const response = await axios.get('/api/admin/contact');
      const data = response.data;

      const formattedRows = data.map((item, index) => ({
        id: item._id,
        sno: index + 1,
        name: item.name,
        phone: item.phone,
        email: item.email,
        message: item.message,
      }));

      setRows(formattedRows);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching contact data:', error);
      snackbar('Failed to fetch contact data.', 'error');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/admin/contact/${id}`);
      setRows((prevRows) => prevRows.filter((row) => row.id !== id));
      snackbar('Contact deleted successfully.', 'success');
    } catch (error) {
      console.error('Error deleting contact:', error);
      snackbar('Error deleting contact:', error)
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const columns = [
    { field: 'sno', headerName: 'S.No', width: 80 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'phone', headerName: 'Phone', width: 150 },
    { field: 'email', headerName: 'Email', width: 200 },
    { field: 'message', headerName: 'Message', width: 300 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Button
          variant="contained"
          color="error"
          size="small"
          onClick={() => handleDelete(params.row.id)}
        >
          Delete
        </Button>
      ),
    },
  ];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-semibold mb-4">Contact Submissions</h1>
      <p className="mb-4">Here is the list of all submitted contact form messages.</p>

      <div style={{ height: 500, width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={8}
          rowsPerPageOptions={[5, 8, 10]}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Page;
