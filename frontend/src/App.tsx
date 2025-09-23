import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Homepage from './pages/Homepage';
import UserList from './pages/UserList';
import PostList from './pages/PostList';
import { useEffect, useState } from 'react';

function App() {
  const location = useLocation();
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);


  return (
      <div className="app">
        <Header />

        <main className="main-content bg-[rgb(26,26,26)]">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/users" element={<UserList text={text} setText={setText} />} />
            <Route path="/posts" element={<PostList text={text} setText={setText} />} />
          </Routes>
        </main>
        

        {location.pathname !== '/' && (
        <div className="w-full p-4 bg-black flex items-center justify-center">
          <div className="container">
              <p className="text-white text-sm">Coded by Harun Bülbül</p>
            </div>
          </div>
        )}
      </div>
  );
}

export default App;
