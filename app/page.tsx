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
      <h1 className="text-4xl font-bold mb-6 text-center">
        Energy Analytics Dashboard
      </h1>

      <div className="text-center text-5xl text-green-400 mb-10">
        {power.toFixed(2)} W
      </div>

      <div className="w-full h-[400px] bg-gray-900 p-4 rounded-xl">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="time" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="power"
              stroke="#00ff88"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}