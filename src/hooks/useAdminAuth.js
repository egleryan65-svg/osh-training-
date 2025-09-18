"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export const useAdminAuth = () => {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await axios.get("/api/admin/me");
      } catch (error) {
        router.push("/login");
      }
    };

    checkAuth();
  }, [router]);
};
