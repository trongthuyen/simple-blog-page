import { BrowserRouter } from 'react-router-dom';
import PostLayout from './containers/PostLayout';
import AppLayout from './containers/AppLayout';
import { SettingsProvider } from '@/store/settings';

const App = () => {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <AppLayout>
          <PostLayout />
        </AppLayout>
      </BrowserRouter>
    </SettingsProvider>
  );
};

export default App;
