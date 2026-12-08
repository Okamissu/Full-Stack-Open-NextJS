import { notFound } from 'next/navigation';
import { getNoteById } from '../../services/notes';
import { toggleNoteImportance } from '@/app/actions/notes';

const NotePage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const note = await getNoteById(Number(id));

  if (!note) {
    notFound();
  }

  return (
    <div>
      <form className="flex items-center gap-2" action={toggleNoteImportance}>
        <p>
          <span className="font-mono text-sm">{note.content}</span> |{' '}
          {note.important ? 'Important' : 'Not important'}
        </p>
        <input type="hidden" name="id" value={note.id} />
        <button type="submit">
          {note.important ? 'Mark as not important' : 'Mark as important'}
        </button>
      </form>
    </div>
  );
};

export default NotePage;
