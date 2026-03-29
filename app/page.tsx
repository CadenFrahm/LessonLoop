'use client'

import { Pencil } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [value, setValue] = useState(0)
  console.log("value:", value)


  function handleClick() {
    console.log("clicked")
    setValue(value + 1)
  }

  return (
    <div>
      <div
        style={{
          backgroundColor: "orange",
          // paddingVertical: 10,
          padding: "10px 20px",
          display: "flex",
          flexDirection: "row",
          gap: 5,
          alignSelf: "flex-start",
          margin: 10,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Pencil size={16} style={{}} />
        <p style={{ fontWeight: "500", fontSize: 14 }}>
          FOR EDUCATORS, BY EDUCATORS
        </p>
      </div>
      <h1>Lesson Plan</h1>
      <h1>Worth Sharing</h1>
      <p>
        Build structured, beautiful lesson plans in minutes — then share them
        with your school, department, or the world.
      </p>
      <button onClick={handleClick}>Filter</button>
    </div>
  );
}
