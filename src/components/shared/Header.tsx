import { Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { useSettings } from '@/store/settings';

const Header = () => {
  const { isDark, toggleTheme } = useSettings();

  return (
    <header className='sticky top-0 z-10 w-full px-4 py-2 border-b shadow-sm bg-card flex items-center justify-between'>
      <Link to='/' className='text-lg font-semibold text-accent'>
        Reader
      </Link>

      <div className='flex items-center gap-2'>
        <button
          type='button'
          onClick={toggleTheme}
          aria-label='Toggle theme'
          title={isDark ? 'Light' : 'Dark'}
          className='cursor-pointer'
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
