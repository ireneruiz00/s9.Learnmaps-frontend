import React from "react";

type DeleteEdgeButtonProps = {
  position: { x: number; y: number };
  onClick: () => void;
};

export const DeleteEdgeButton: React.FC<DeleteEdgeButtonProps> = ({ position, onClick }) => (
  <div
    className="absolute z-50 pointer-events-auto"
    style={{
      left: `${position.x}px`,
      top: `${position.y}px`,
      transform: 'translate(-50%, -50%)'
    }}
  >
    <button
      onClick={onClick}
      className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-full shadow-lg transition-colors"
      title="Delete edge"
    >
      <svg 
        width="16" 
        height="16" 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c0-1 1-2 2-2v2m-6 5v6m4-6v6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  </div>
);