export const VALID = ['low', 'medium', 'high'] as const; 
export type Priority = (typeof VALID)[number]; 
 
export function normalizePriority(value: unknown): Priority { 
  if (typeof value !== 'string') { 
    return 'medium'; 
  } 
  const text = value.trim().toLowerCase(); 
  if ((VALID as readonly string[]).includes(text)) { 
    return text as Priority; 
  } 
  return 'medium'; 
} 