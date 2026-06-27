import { cn } from '@/utils/helper';
import { Editor } from '@tiptap/react';
import {
  ArrowDownWideNarrow,
  CodeXml,
  List,
  ListOrdered,
  Redo2,
  Undo2,
} from 'lucide-react';

interface EditorMenuBarProps {
  editor: Editor | null;
  hr?: boolean;
}

const EditorMenuBar = ({ editor, hr = true }: EditorMenuBarProps) => {
  if (!editor) {
    return null;
  }

  const btnClassNames = 'hover:bg-secondary duration-200 py-1 px-2 rounded-md';
  const isActiveBtnClassNames =
    'bg-accent text-accent-foreground py-1 px-2 rounded-md';

  return (
    <div
      className={cn(
        'sticky top-0 z-999 bg-inherit -mx-4 px-4 pt-2 flex justify-between',
        hr ? 'pb-2 border-b-2' : '',
      )}
    >
      <div className='flex flex-wrap items-center gap-4'>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
          type='button'
          className={
            editor.isActive('heading', { level: 1 })
              ? isActiveBtnClassNames
              : btnClassNames
          }
        >
          H<span className='text-xs'>1</span>
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          type='button'
          className={
            editor.isActive('heading', { level: 2 })
              ? isActiveBtnClassNames
              : btnClassNames
          }
        >
          H<span className='text-xs'>2</span>
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          type='button'
          className={
            editor.isActive('heading', { level: 3 })
              ? isActiveBtnClassNames
              : btnClassNames
          }
        >
          H<span className='text-xs'>3</span>
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 4 }).run()
          }
          type='button'
          className={
            editor.isActive('heading', { level: 4 })
              ? isActiveBtnClassNames
              : btnClassNames
          }
        >
          H<span className='text-xs'>4</span>
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 5 }).run()
          }
          type='button'
          className={
            editor.isActive('heading', { level: 5 })
              ? isActiveBtnClassNames
              : btnClassNames
          }
        >
          H<span className='text-xs'>5</span>
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 6 }).run()
          }
          type='button'
          className={
            editor.isActive('heading', { level: 6 })
              ? isActiveBtnClassNames
              : btnClassNames
          }
        >
          H<span className='text-xs'>6</span>
        </button>
        <button
          onClick={() => editor.chain().focus().setParagraph().run()}
          type='button'
          className={
            editor.isActive('paragraph') ? isActiveBtnClassNames : btnClassNames
          }
        >
          paragraph
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editor.can().chain().focus().toggleBold().run()}
          type='button'
          className={
            editor.isActive('bold') ? isActiveBtnClassNames : btnClassNames
          }
        >
          <b>B</b>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editor.can().chain().focus().toggleItalic().run()}
          type='button'
          className={
            editor.isActive('italic') ? isActiveBtnClassNames : btnClassNames
          }
        >
          <i>I</i>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          disabled={!editor.can().chain().focus().toggleStrike().run()}
          type='button'
          className={
            editor.isActive('strike') ? isActiveBtnClassNames : btnClassNames
          }
        >
          <s>Strike</s>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          type='button'
          className={
            editor.isActive('bulletList')
              ? isActiveBtnClassNames
              : btnClassNames
          }
        >
          <List size={24} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          type='button'
          className={
            editor.isActive('orderedList')
              ? isActiveBtnClassNames
              : btnClassNames
          }
        >
          <ListOrdered size={24} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCode().run()}
          disabled={!editor.can().chain().focus().toggleCode().run()}
          type='button'
          className={
            editor.isActive('code') ? isActiveBtnClassNames : btnClassNames
          }
        >
          <CodeXml size={24} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          type='button'
          className={
            editor.isActive('codeBlock') ? isActiveBtnClassNames : btnClassNames
          }
        >
          {'{ }'}
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          type='button'
          className={
            editor.isActive('blockquote')
              ? isActiveBtnClassNames
              : btnClassNames
          }
        >
          ❝ ❞
        </button>
        <button
          type='button'
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className={btnClassNames}
        >
          ―
        </button>
        <button
          type='button'
          onClick={() => editor.chain().focus().setHardBreak().run()}
          className={btnClassNames}
        >
          <ArrowDownWideNarrow size={24} />
        </button>
        <button
          type='button'
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().chain().focus().undo().run()}
          className={btnClassNames}
        >
          <Undo2 size={24} />
        </button>
        <button
          type='button'
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().chain().focus().redo().run()}
          className={btnClassNames}
        >
          <Redo2 size={24} />
        </button>
      </div>
    </div>
  );
};

export default EditorMenuBar;
