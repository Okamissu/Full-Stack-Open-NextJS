'use client';

import Link from 'next/link';
import { useState } from 'react';

type Note = {
  id: number;
  content: string;
  important: boolean;
};

const NoteList = ({ notes }: { notes: Note[] }) => {
  const [importantOnly, setImportantOnly] = useState(false);

  const notesToShow = importantOnly ? notes.filter((n) => n.important) : notes;

  return (
    <div>
      <button onClick={() => setImportantOnly(!importantOnly)}>
        {importantOnly ? 'Show all' : 'Show important only'}
      </button>
      <ul>
        {notesToShow.map((note) => (
          <li key={note.id}>
            <Link href={`/notes/${note.id}`}>{note.content}</Link>
            {note.important && <strong> (important)</strong>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoteList;
