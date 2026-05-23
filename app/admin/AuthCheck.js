"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthCheck() {
  const router = useRouter();

  useEffect(() => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      router.push("/admin");
    }
    // const handlePopState = () => {
    //   // Only clear token if navigating back to login/admin
    //   const referrer = document.referrer;

    //   if (referrer.includes("/admin")) {
    //     sessionStorage.removeItem("token");
    //     router.push("/admin");
    //   }
    // };

    // window.addEventListener("popstate", handlePopState);

    // return () => {
    //   window.removeEventListener("popstate", handlePopState);
    // };
  }, []);

  return null;
}