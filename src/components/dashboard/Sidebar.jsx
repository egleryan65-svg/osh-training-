"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PiStudent } from "react-icons/pi";
import { IoMdContacts } from "react-icons/io";
import { useMutation } from "@tanstack/react-query";
import { Button, Typography } from "@mui/material";
import axios from "axios";
import { useSnackbar } from "../../hooks/useSnackbar";

const Sidebar = () => {
  const showSnackbar = useSnackbar();
  const pathName = usePathname();
  const router = useRouter();
  const [adminEmail, setAdminEmail] = useState("");

  // Fetch admin email on mount
  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await axios.get("/api/admin/me");
        if (res.data.authenticated) {
          setAdminEmail(res.data.email);
        } else {
          setAdminEmail("");
          showSnackbar("Not authenticated. Redirecting to login...", "warning");
          router.push("/login");
        }
      } catch (error) {
        setAdminEmail("");
        showSnackbar("Failed to verify admin session", "error");
      }
    };

    fetchAdmin();
  }, []);

  const mutation = useMutation({
    mutationFn: async () => {
      await axios.post("/api/admin/logout");
    },
    onSuccess: () => {
     showSnackbar("Logout successful", "success");
      router.push("/login");
    },
    onError: (error) => {
       const message = error.response?.data?.error || "Logout failed";
      showSnackbar(message, "error");
    },
  });

  return (
    <div>
      <h2 className="md:text-2xl text-[14px] font-bold mb-6">Dashboard</h2>
      <ul className="space-y-4">
        <li>
          <Link
            href="/admin/students"
            className={`hover:text-yellow-400 px-2 py-1 rounded flex gap-3 ${
              pathName === "/admin/students" ? "bg-[#0A7FC3]" : ""
            }`}
          >
            <PiStudent size={18} className="mt-[2px]" />
            <span className="md:block hidden"> Students</span>
          </Link>
        </li>
        <li>
          <Link
            href="/admin/contact"
            className={`hover:text-yellow-400 px-2 py-1 rounded flex gap-3 ${
              pathName === "/admin/contact" ? "bg-[#0A7FC3]" : ""
            }`}
          >
            <IoMdContacts size={18} className="mt-[2px]" />
            <span className="md:block hidden"> Contact</span>
          </Link>
        </li>
      </ul>

      {/* Show logged-in admin email */}
      {adminEmail && (
        <div className=" md:block hidden">

        <Typography sx={{marginTop:'12px', fontSize:{xs:'10px', md:'14px'}}} variant="body1">
          Logged in as: {adminEmail}
        </Typography>
        </div>
      )}

      <div className="absolute bottom-[7%] md:block hidden">
        <Button
          onClick={() => mutation.mutate()}
          variant="outlined"
          color="error"
          sx={{fontSize:{xs:'12px', sm:'16px'}}}
        >
          Logout
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
