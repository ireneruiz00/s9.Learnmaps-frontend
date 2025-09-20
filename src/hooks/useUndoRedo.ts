// useUndoRedo.ts
import { useState } from "react";

export const useUndoRedo = <T,>(initial: T) => {
  const [history, setHistory] = useState<T[]>([initial])
  const [index, setIndex] = useState(0)

  const present = history[index]

  const set = (value: T) => {
    const newHist = history.slice(0, index + 1)
    newHist.push(value)
    setHistory(newHist)
    setIndex(newHist.length - 1)
  }

  const undo = () => {
    if (index > 0) {
      const newIndex = index - 1;
      setIndex(newIndex);
      return history[newIndex]; // Devolver el estado anterior
    }
    return null;
  }

  const redo = () => {
    if (index < history.length - 1) {
      const newIndex = index + 1;
      setIndex(newIndex);
      return history[newIndex]; // Devolver el siguiente estado
    }
    return null;
  }

  const reset = (value: T) => {
    setHistory([value])
    setIndex(0)
  }

  return { 
    present, 
    set, 
    undo, 
    redo, 
    reset, 
    canUndo: index > 0, 
    canRedo: index < history.length - 1 
  }
}