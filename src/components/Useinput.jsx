import { useState } from "react";

export default function Useinput() {
    const [value, setvalue] = useState("");
    const [result, setresult] = useState("Result");

    return (
        <div className="bg-black h-screen flex justify-center items-center">
            
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-[350px]">
                
                <h1 className="text-center text-3xl font-bold mb-6 text-gray-800">
                    User Input
                </h1>

                <input
                    onChange={(e) => setvalue(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 mb-5"
                    type="number"
                    placeholder="Enter a number..."
                />

                <div className="flex flex-col gap-4">
                    
                    <button
                        onClick={() =>
                            setresult(value % 2 == 0 ? "Even Number" : "Odd Number")
                        }
                        className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition"
                    >
                        Check Even / Odd
                    </button>

                    <button
                        onClick={() =>
                            setresult(value >= 0 ? "Positive Number" : "Negative Number")
                        }
                        className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold transition"
                    >
                        Check Positive / Negative
                    </button>
                </div>

                <p className="text-center mt-6 text-2xl font-bold text-gray-700">
                    {result}
                </p>
            </div>
        </div>
    );
}