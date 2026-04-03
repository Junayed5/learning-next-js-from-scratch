import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata ={
  title: "Learning-Next JS",
  description: "I am learning next js basic to advance"
}

export default function Home() {
  return (
    <div>
      <h1 className="text-6xl text-blue-600 mx-auto flex justify-center items-center">This is home page</h1>
    </div>
  );
}
