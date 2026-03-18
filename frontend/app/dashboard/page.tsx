'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { getAccessToken, logout } from '@/lib/auth';
import { categoryMap } from '@/lib/constants';
import { Note } from '@/lib/types';

export default function DashboardPage() {
  const router = useRouter();
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      router.push('/login');
      return;
    }

    apiFetch<Note[]>('/notes/', {}, token)
      .then(setNotes)
      .catch(() => {
        logout();
        router.push('/login');
      });
  }, [router]);

  const filteredNotes = useMemo(() => {
    if (selectedCategory === 'all') return notes;
    return notes.filter((note) => note.category === selectedCategory);
  }, [notes, selectedCategory]);

  const categoryCounts = useMemo(() => ({
    random: notes.filter(n => n.category === 'random').length,
    school: notes.filter(n => n.category === 'school').length,
    personal: notes.filter(n => n.category === 'personal').length,
    drama: notes.filter(n => n.category === 'drama').length,
  }), [notes]);

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h5 onClick={() => setSelectedCategory('all')}>All Categories</h5>
        {Object.entries(categoryMap).map(([key, meta]) => (
          <button
            key={key}
            className={`category-item ${selectedCategory === key ? 'active' : ''}`}
            onClick={() => setSelectedCategory(key)}
          >
            <span><i style={{ backgroundColor: meta.color }} />{meta.label}</span>
            <span>{categoryCounts[key as keyof typeof categoryCounts]}</span>
          </button>
        ))}
      </aside>

      <main className="dashboard-main">
        <div className="dashboard-actions">
          <Link href="/notes/new" className="primary-outline-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 5V19M5 12H19" stroke="#7A5A3A" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>New Note</span>
          </Link>
          <button className="ghost-btn" onClick={() => { logout(); router.push('/login'); }}>
            <Image src="/logout.png" alt="Logout" width={20} height={20} />
          </button>
        </div>

        {filteredNotes.length === 0 ? (
          <div className="empty-state">
            <Image src="/boba.png" alt="boba" className="empty-image" width={297} height={297} />
            <p>I'm just here waiting for your charming notes...</p>
          </div>
        ) : (
          <div className="notes-grid">
            {filteredNotes.map((note) => {
              const meta = categoryMap[note.category];
              return (
                <Link
                  href={`/notes/${note.id}/edit`}
                  key={note.id}
                  className="note-card"
                  style={{ backgroundColor: `${meta.color}66`, borderColor: meta.color }}
                >
                  <div className="note-meta">
                    <span className="note-date">{new Date(note.updated_at).toLocaleDateString()}</span>
                    <span>{meta.label}</span>
                  </div>
                  <h2>{note.title}</h2>
                  <p>{note.content}</p>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
