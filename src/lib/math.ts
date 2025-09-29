export const calculateMidpoint = (
  sourcePos: { x: number; y: number },
  targetPos: { x: number; y: number }
) => ({
  x: (sourcePos.x + targetPos.x) / 2,
  y: (sourcePos.y + targetPos.y) / 2,
});