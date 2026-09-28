"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AutoRefresh() {
  const router = useRouter();

  useEffect(() => {
    // Set up an interval to refresh every 5 seconds (5000ms)
    const interval = setInterval(() => {
      router.refresh();
    }, 5000);

    // Clear the interval when the component unmounts to prevent memory leaks
    return () => clearInterval(interval);
  }, [router]);

  return <div className="col-span-full text-center py-12 text-gray-400">This page automatically refreshes data in the background.</div>;
}
