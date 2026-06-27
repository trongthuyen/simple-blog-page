import { Editor, EditorContent } from '@tiptap/react';
import EditorMenuBar from './EditorMenuBar';

interface ArticleProps {
  editor: Editor | null;
  isEditable: boolean;
  contentError: string;
}

const Article = ({ editor, isEditable, contentError }: ArticleProps) => {
  if (!editor) {
    return null;
  }

  return (
    // id is to extract headings
    <article className='leading-8 text-ink' id='post-content-area'>
      <div
        className={
          isEditable
            ? 'bottom-2 rounded-md bg-paper-2 p-4'
            : 'w-full max-w-full'
        }
      >
        {isEditable && <EditorMenuBar editor={editor} />}
        <EditorContent editor={editor} />
      </div>
      {contentError && <p className='mt-1 text-accent'>{contentError}</p>}
    </article>
  );
};

export default Article;
