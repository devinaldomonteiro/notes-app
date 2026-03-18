'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { apiFetch } from '@/lib/api';
import { getAccessToken } from '@/lib/auth';
import { categoryMap } from '@/lib/constants';
import { Note } from '@/lib/types';
import CategoryDropdown from './CategoryDropdown';

export default function NoteForm({ note }: { note?: Note }) {
  const router = useRouter();
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [category, setCategory] = useState<Note['category']>(note?.category || 'random');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const panelColor = useMemo(() => categoryMap[category].color, [category]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = getAccessToken();
      if (!token) {
        router.push('/login');
        return;
      }

      await apiFetch(note ? `/notes/${note.id}/` : '/notes/', {
        method: note ? 'PATCH' : 'POST',
        body: JSON.stringify({ title, content, category }),
      }, token);

      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="note-editor-shell">
      <div className="topbar">
        <CategoryDropdown 
          value={category}
          options={Object.entries(categoryMap).map(([value, meta]) => ({ label: meta.label, value, color: meta.color }))}
          onChange={(v) => setCategory(v as Note['category'])}
        />
        <button
          type="button"
          className="close-btn"
          aria-label="Cancel and go back"
          onClick={() => router.push('/dashboard')}
        >
          &#10005;
        </button>
      </div>

      <div className="note-editor" style={{ borderColor: panelColor, backgroundColor: `${panelColor}66` }}>
        <p className="edited-at">{note ? `Last Edited: ${new Date(note.updated_at).toLocaleString()}` : 'New note'}</p>
        <input
          className="title-input"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="content-input"
          placeholder="Pour your heart out..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={18}
        />
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="floating-save">
          <Image src="/save.svg" alt="Save" width={24} height={24} />
        </button>
      </div>
    </form>
  );
}
