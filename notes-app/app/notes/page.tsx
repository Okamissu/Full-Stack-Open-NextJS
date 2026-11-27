import { getNotes } from '../services/notes';
import Link from 'next/link';
import NoteList from './NoteList';

const Notes = () => {
  const notes = getNotes();
  return (
    <div>
      <h2>Notes</h2>
      <NoteList notes={notes} />
    </div>
  );
};
export default Notes;
