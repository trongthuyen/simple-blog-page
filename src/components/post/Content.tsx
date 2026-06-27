import { Editor, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { TableKit } from '@tiptap/extension-table';
import React, { useEffect, useState } from 'react';
import Article from './Article';
import { FormattedPost } from '@/utils/types/post';
import BubbleMenu, { BubbleMenuItem } from '../shared/BubbleMenu';
import { PenSquare, Share, X } from 'lucide-react';
import { estimateReadingTime } from '@/utils/helper';

interface ContentProps {
  post: FormattedPost;
}

const Content = ({ post }: ContentProps) => {
  const [isEditable, setIsEditable] = useState<boolean>(false);

  const [title, setTitle] = useState<string>(post.title);
  const [titleError, setTitleError] = useState<string>('');
  const [tempTitle, setTempTitle] = useState<string>(title);

  const [content, setContent] = useState<string>(post.content);
  const [contentError, setContentError] = useState<string>('');
  const [tempContent, setTempContent] = useState<string>(content);

  const handleOnChangeTitle = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (title) setTitleError('');
    setTitle(e.target.value);
  };

  const handleOnChangeContent = ({ editor }: { editor: Editor }) => {
    if (!(editor as Editor).isEmpty) setContentError('');
    setContent((editor as Editor).getHTML());
  };

  const editor = useEditor({
    extensions: [
      StarterKit,
      TableKit.configure({
        table: { resizable: true },
      }),
    ],
    onUpdate: handleOnChangeContent,
    editable: isEditable,
    editorProps: {
      attributes: {
        class:
          'bg-primary-2 text-slate-800 dark:text-slate-100 leading-8 focus:outline-none w-full max-w-full',
      },
    },
    content,
  });

  const handleIsEditable = (bool: boolean) => {
    setIsEditable(bool);
    editor?.setEditable(bool);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // validation checks
    if (title === '') setTitleError('This field is required.');
    if (editor?.isEmpty) setContentError('This field is required.');
    if (title === '' || editor?.isEmpty) return;

    const data = { title, content };

    handleIsEditable(false);
    setTempTitle('');
    setTempContent('');

    setTitle(data.title);
    setContent(data.content);
    editor?.commands.setContent(data.content);
  };

  const onEdit = () => {
    handleIsEditable(!isEditable);
    setTempTitle(!isEditable ? title : tempTitle);
    setTempContent(!isEditable ? content : tempContent);
    editor?.setEditable(!isEditable);
    if (isEditable) {
      editor?.commands.setContent(tempContent);
    }
  };

  const bubbleMenuItems: BubbleMenuItem[] = [
    {
      icon: isEditable ? (
        <X size={18} className='text-accent-foreground' />
      ) : (
        <PenSquare size={18} className='text-accent-foreground' />
      ),
      tooltip: 'Edit',
      onClick: onEdit,
    },
    {
      icon: <Share size={18} className='text-primary-foreground' />,
      tooltip: 'Share',
      onClick: () => alert('Share the post'),
      className: 'bg-primary',
    },
    {
      icon: <span className='text-xs text-card'>Top</span>,
      tooltip: 'Move to top',
      onClick: () => window.scrollTo({ top: 0 }),
      className: 'bg-card-foreground',
    },
  ];

  const formButtons = (
    <div className='sticky bottom-4 z-1000 flex justify-end gap-4 mt-16'>
      <button type='button' onClick={onEdit} className='btn btn-primary'>
        Cancel
      </button>
      <button type='submit' className='btn btn-accent'>
        Update
      </button>
    </div>
  );

  useEffect(() => {
    if (post && document) {
      document.title = isEditable ? `Edit | ${post.title}` : post.title;
    }
  }, [post, isEditable]);

  return (
    <div className='mx-auto max-w-4xl space-y-8 mt-8 lg:mt-0'>
      {/* menu */}
      <BubbleMenu items={bubbleMenuItems} />

      <form onSubmit={handleSubmit}>
        {/* header */}
        {isEditable ? (
          <div>
            <textarea
              className='border border-border rounded-xl bg-background p-4 w-full'
              placeholder='Title'
              onChange={handleOnChangeTitle}
              value={title}
              rows={1}
            />
            {titleError && <p className='text-accent mt-2'>{titleError}</p>}
          </div>
        ) : (
          <>
            <h3 className='font-bold text-3xl'>{title}</h3>
            <span className='inline-block mt-2 text-xs text-muted-foreground italic'>
              Last updated: {post.updatedAt}
              <span className='mx-2'>•</span>
              {estimateReadingTime(post.content)} read
            </span>
          </>
        )}

        {/* cover image */}
        <div className='relative w-full my-8 lg:my-16'>
          <img alt={post.title} src={post.image} className='w-full' />
        </div>

        {/* body */}
        <Article
          editor={editor}
          isEditable={isEditable}
          contentError={contentError}
        />

        {/* submit button */}
        {isEditable && formButtons}
      </form>
    </div>
  );
};

export default Content;
