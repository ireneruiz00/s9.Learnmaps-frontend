import { useState, useRef } from "react";

export const useUndoRedo = <T,>(initial: T) => {
  const [history, setHistory] = useState<T[]>([initial]);
  const [index, setIndex] = useState(0);
  const [isApplying, setIsApplying] = useState(false); // Cambiar a useState

  const present = history[index];

  const set = (value: T) => {
    if (isApplying) return; // no guardar durante undo/redo

    const newHist = history.slice(0, index + 1);
    newHist.push(value);
    setHistory(newHist);
    setIndex(newHist.length - 1);
  };

  const undo = () => {
    if (index > 0) {
      const newIndex = index - 1;
      const previousState = history[newIndex];
      
      setIsApplying(true);
      setIndex(newIndex);
      
      return previousState;
    }
    return null;
  };

  const redo = () => {
    if (index < history.length - 1) {
      const newIndex = index + 1;
      const nextState = history[newIndex];
      
      setIsApplying(true);
      setIndex(newIndex);
      
      return nextState;
    }
    return null;
  };

  const reset = (value: T) => {
    setHistory([value]);
    setIndex(0);
    setIsApplying(false);
  };

  const finishApply = () => {
    setIsApplying(false);
  };

  return {
    present,
    set,
    undo,
    redo,
    reset,
    finishApply,
    canUndo: index > 0,
    canRedo: index < history.length - 1,
    isApplying, // Exponer la flag
  };
};