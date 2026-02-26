"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  Timestamp,
  query,
  orderBy,
  limit,
  onSnapshot,
} from "firebase/firestore";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function Card({ title, value }: any) {
  return (
    <div className="bg-gray-900 p-6 rounded-xl shadow-lg text-center">
      <h2 className="text-sm text-gray-400 mb-2">{title}</h2>
      <div className="text-2xl font-bold text-green-400">{value}</div>
    </div>
  );
}

export default function Home() {
  const [power, setPower] = useState(0);
  const [data, setData] = useState<any[]>([]);

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    // 🔹 Listen to last 60 entries
    const q = query(
      collection(db, "energy_data"),
      orderBy("timestamp", "desc"),
      limit(60)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const readings = snapshot.docs.map((doc) => ({
        power: doc.data().power,
        time: new Date(doc.data().timestamp.seconds * 1000)
          .toLocaleTimeString()
          .slice(0, 5),
      }));

      setData(readings.reverse());
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    // 🔹 Simulate 1-minute IoT sampling
    const interval = setInterval(async () => {
      const newPower = 400 + Math.random() * 200;
      setPower(newPower);

      await addDoc(
        collection(db, "energy_data"),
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
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
  <div className="min-h-screen bg-black text-white p-8">
    <h1 className="text-4xl font-bold mb-8 text-center">
      Energy Intelligence Dashboard
    </h1>

    {/* Parameter Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-10">
      <Card title="Voltage" value="232 V" />
      <Card title="Current" value="2.4 A" />
      <Card title="Power" value="520 W" />
      <Card title="Energy" value="3.2 kWh" />
      <Card title="Frequency" value="50 Hz" />
      <Card title="Power Factor" value="0.92" />
    </div>

    {/* Graph Section Placeholder */}
    <div className="bg-gray-900 p-6 rounded-xl">
      Chart Section
    </div>
  </div>
);
}