export type Category = {
  value: 'random' | 'personal' | 'school' | 'drama';
  label: string;
  color: string;
};

export type Note = {
  id: number;
  title: string;
  content: string;
  category: Category['value'];
  category_label: string;
  created_at: string;
  updated_at: string;
};
