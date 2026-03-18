'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import NoteForm from '@/components/NoteForm';
import { apiFetch } from '@/lib/api';
import { getAccessToken } from '@/lib/auth';
import { Note } from '@/lib/types';

export default function EditNotePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [note, setNote] = useState<Note | null>(null);

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      router.push('/login');
      return;
    }

    apiFetch<Note>(`/notes/${params.id}/`, {}, token)
      .then(setNote)
      .catch(() => router.push('/dashboard'));
  }, [params.id, router]);

  if (!note) {
    return <div className="loading-state">Loading note...</div>;
  }

  return <NoteForm note={note} />;
}
