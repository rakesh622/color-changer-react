import "./App.css";
import { useState } from "react";

function App() {
  const [color, setColor] = useState("bg-white");

  return (
    <div className={`min-h-screen ${color} flex justify-center items-center`}>
       
       <div className="bg-white p-8 rounded-xl shadow-xl text-center">
        <h1 className="text-3xl font-bold mb-6">Color Changer</h1>
        <div className="flex gap-4">
          <button onClick={()=> setColor("bg-red-200")} className="bg-red-500 rounded px-3 shadow-xl text-white py-2">Red</button>
          <button onClick={()=> setColor("bg-green-200")} className="bg-green-500 rounded px-3 shadow-xl text-white py-2">Green</button>
          <button onClick={()=> setColor("bg-blue-200")} className="bg-blue-500 rounded px-3 shadow-xl text-white py-2">Blue</button>
          <button onClick={()=> setColor("bg-gray-200")} className="bg-gray-500 rounded px-2 py-2 shadow text-white">Gray</button>
        </div>
       </div>
      
    </div>
  );
}

export default App;
