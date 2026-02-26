"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

export default function Home() {
  const [power, setPower] = useState(0);

  useEffect(() => {
    const interval = setInterval(async () => {
      const newPower = 400 + Math.random() * 200;
      setPower(newPower);

      await addDoc(
        collection(db, "energy_data", "lab01", new Date().toISOString().split("T")[0]),
        {
          voltage: 230 + Math.random() * 5,
          current: 2 + Math.random(),
          power: newPower,
          energy: Math.random() * 10,
          pf: 0.9,
          frequency: 50,
          timestamp: Timestamp.now(),
        }
      );
    }, 60000); // 1 minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4">Live Power</h1>
      <div className="text-6xl text-green-400">
        {power.toFixed(2)} W
      </div>
    </div>
  );
}