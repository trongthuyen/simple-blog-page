/* eslint-disable react-hooks/set-state-in-effect */
import { cn } from '@/utils/helper';
import { FormattedPost, TableOfContent } from '@/utils/types/post';
import { memo, useEffect, useState } from 'react';

const HEADING_TAG_NAMES = Array.from({ length: 6 }, (_, i) => `h${i + 1}`);

interface PostSidebarProps {
  post: FormattedPost;
  className?: string;
}

const PostSidebar = ({ post, className }: PostSidebarProps) => {
  const [tableOfContentsLevel, setTableOfContents] = useState<TableOfContent[]>(
    [],
  );
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  const retrieveTableOfContents = () => {
    const postContentElm = document.getElementById('post-content-area');
    if (postContentElm) {
      const headingElms = postContentElm.querySelectorAll(
        HEADING_TAG_NAMES.join(','),
      );
      const headingList: TableOfContent[] = [];
      headingElms.forEach((elm) => {
        const trimmedContent = elm.textContent.replace(/copy$/, ''); // fix re-rendering causes unexpected contents
        if (trimmedContent) {
          elm.setAttribute('id', encodeURIComponent(trimmedContent ?? ''));
          elm.setAttribute('class', `group/heading !flex !items-center`);
          elm.appendChild(document.createElement('a'));
          const linkIconElm = elm.getElementsByTagName('a')[0];
          const url = `${window.location.origin}${
            window.location.pathname
          }#${encodeURIComponent(trimmedContent ?? '')}`;
          linkIconElm.setAttribute(
            'class',
            'inline-block h-fit w-fit ml-4 px-2 rounded-sm !text-xs !no-underline leading-5 bg-muted !text-muted-ink border opacity-0 group-hover/heading:opacity-100 cursor-pointer',
          );
          linkIconElm.setAttribute('href', url);
          linkIconElm.textContent = 'copy';
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          linkIconElm.onclick = (event: any) => {
            event?.preventDefault();
            navigator.clipboard.writeText(url);
            linkIconElm.textContent = 'copied';
            setTimeout(() => (linkIconElm.textContent = 'copy'), 3000);
          };
          headingList.push({
            id: encodeURIComponent(trimmedContent ?? ''),
            src: `#${encodeURIComponent(trimmedContent ?? '')}`,
            text: trimmedContent,
            level: Number(elm.tagName.match(/\d+/)?.[0]),
          });
        }
      });
      setTableOfContents(headingList);
    }
  };

  const maxTableOfContentsLevel = post.tableOfContentsLevel || 3; // jsut for demo

  useEffect(() => {
    if (post) {
      retrieveTableOfContents();
    }
  }, [post]);

  useEffect(() => {
    if (!tableOfContentsLevel.length) {
      return;
    }

    const postContentElm = document.getElementById('post-content-area');
    if (!postContentElm) {
      return;
    }

    const headingElms = Array.from(
      postContentElm.querySelectorAll<HTMLElement>(
        HEADING_TAG_NAMES.join(', '),
      ),
    );

    if (!headingElms.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSectionId(visibleEntry.target.id);
        }
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.5, 0.7],
      },
    );

    headingElms.forEach((headingElm) => observer.observe(headingElm));

    return () => observer.disconnect();
  }, [tableOfContentsLevel]);

  return (
    <aside className={cn('relative inline-block w-full md:w-76', className)}>
      <div className='sticky top-16 w-full p-4 bg-paper-2 text-foreground border rounded-2xl'>
        <p className='space-y-1 text-xs'>
          <strong className='inline-block font-semibold'>
            By {post.author}
          </strong>
          <br />
          <span className='inline-block text-muted-foreground italic'>
            Published at {post.createdAt}
          </span>
        </p>

        {!!maxTableOfContentsLevel && (
          <details open className='mt-4'>
            <summary className='text-xs text-foreground cursor-pointer mb-2'>
              Table of Contents
            </summary>
            <ul>
              {tableOfContentsLevel.map((item, idx) =>
                item.level <= maxTableOfContentsLevel ? (
                  <li
                    key={item.id + idx}
                    style={{
                      marginLeft: `${item.level * 16}px`,
                    }}
                  >
                    <a
                      href={item.src}
                      className={cn(
                        'block text-xs transition-colors hover:text-link',
                        activeSectionId === item.id
                          ? 'lg:font-bold lg:text-link'
                          : 'lg:text-link/50',
                      )}
                    >
                      {item.text}
                    </a>
                  </li>
                ) : null,
              )}
            </ul>
          </details>
        )}
      </div>
    </aside>
  );
};

export default memo(PostSidebar);
