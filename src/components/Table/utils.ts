import type { Column } from './types'

// Function to count the leaves (non-hidden columns) of a given column
export function countLeaves<T>(col: Column<T>): number {
  if (!col.children || col.children.length === 0) return 1;

  return col.children.filter(col => !col.hidden)
    .reduce((sum, child) => sum + countLeaves(child), 0);
}