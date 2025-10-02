import React from "react";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children?: React.ReactNode;
}

export const Dialog: React.FC<Props> = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => onOpenChange(false)}>
      <div className="bg-white rounded-md p-4 w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}

export const DialogHeader: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div className="mb-4">{children}</div>
)

export const DialogTitle: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <h3 className="text-xl font-bold text-[#034C53]">{children}</h3>
)

export const DialogContent: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div>{children}</div>
)