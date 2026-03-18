export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export const categoryMap = {
  random: { label: 'Random Thoughts', color: '#EF9C66' },
  personal: { label: 'Personal', color: '#78ABA8' },
  school: { label: 'School', color: '#FCDC94' },
  drama: { label: 'Drama', color: '#C8CFA0' },
} as const;
