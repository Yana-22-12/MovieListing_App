
import React from "react";

export default function Loading() {
  return (
    <div className="flex justify-center items-center min-h-[80vh]">
     
      <div className="flex flex-col md:flex-row gap-6 p-4 w-full max-w-4xl">
        
       
        <div className="w-64 h-96 bg-gray-300 rounded-xl animate-pulse" />
        
        
        <div className="flex-1 space-y-4">
          <div className="h-8 w-3/4 bg-gray-300 rounded-lg animate-pulse" />
          <div className="h-6 w-1/2 bg-gray-300 rounded-lg animate-pulse" />
          <div className="h-6 w-5/6 bg-gray-300 rounded-lg animate-pulse" />
          <div className="h-6 w-2/3 bg-gray-300 rounded-lg animate-pulse" />
          <div className="h-24 w-full bg-gray-300 rounded-lg animate-pulse" />
        </div>
      </div>
    </div>
  );
}

