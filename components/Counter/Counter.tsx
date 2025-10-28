"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);
  const incrementByAmount = (amount: number) => setCount(count + amount);

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8">
      <div className="bg-white rounded-lg shadow-xl p-8 border border-gray-200">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Counter App
        </h2>

        {/* Counter Display */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 mb-8">
          <div className="text-center">
            <p className="text-white text-lg mb-2">Current Count</p>
            <p className="text-7xl font-bold text-white">{count}</p>
          </div>
        </div>

        {/* Main Controls */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={decrement}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          >
            - Decrement
          </button>
          <button
            onClick={reset}
            className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          >
            Reset
          </button>
          <button
            onClick={increment}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          >
            + Increment
          </button>
        </div>

        {/* Increment by Amount */}
        <div className="border-t border-gray-200 pt-6">
          <p className="text-center text-gray-600 mb-4 font-medium">
            Increment by Amount
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => incrementByAmount(5)}
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-lg transition duration-200"
            >
              +5
            </button>
            <button
              onClick={() => incrementByAmount(10)}
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-lg transition duration-200"
            >
              +10
            </button>
            <button
              onClick={() => incrementByAmount(50)}
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-lg transition duration-200"
            >
              +50
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
