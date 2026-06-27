import Content from '@/components/post/Content';
import PostSidebar from '@/components/post/PostSidebar';
import Breadcrumb from '@/components/shared/Breadcrumb';
import { SAMPLE_POSTS } from '@/mock/posts.mock';
import { FormattedPost } from '@/utils/types/post';

const PostLayout = () => {
  const post: FormattedPost = SAMPLE_POSTS[0];

  const breadcrumb = [
    {
      label: 'Blogs',
      href: '/blogs',
    },
    {
      label: post.category,
      href: `/blogs/${post.category.toLowerCase()}`,
    },
    {
      label: post.title,
    },
  ];

  return (
    <main className='w-full h-full m-0 px-4 flex gap-4 flex-wrap'>
      {/* breadcrumb */}
      <Breadcrumb elements={breadcrumb} className='w-full' />

      {/* sidebar */}
      <PostSidebar post={post} />

      {/* content */}
      <div className='flex-1 inline-block'>
        <Content post={post} />
      </div>
    </main>
  );
};

export default PostLayout;
