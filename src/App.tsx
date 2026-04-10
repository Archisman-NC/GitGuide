import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { UserRepos } from './pages/UserRepos';

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/users/:username/repos" element={<UserRepos />} />
    </Routes>
  );
};

export default App;
