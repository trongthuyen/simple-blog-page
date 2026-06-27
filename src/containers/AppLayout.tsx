import { PropsWithChildren } from 'react';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import { useSettings } from '@/store/settings';

const AppLayout = ({ children }: PropsWithChildren) => {
  const { isDark } = useSettings();

  return (
    <main
      className={`w-full h-full m-0 p-0 bg-background text-foreground space-y-4 ${isDark ? 'dark' : ''}`}
    >
      {/* header */}
      <Header />

      {/* content */}
      <div className='w-full h-fit bg-inherit text-inherit mb-16'>
        {children}
      </div>

      {/* footer */}
      <Footer />
    </main>
  );
};

export default AppLayout;
