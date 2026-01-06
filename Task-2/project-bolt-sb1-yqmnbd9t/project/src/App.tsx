import { useState, useEffect } from 'react';
import { UsernamePrompt } from './components/UsernamePrompt';
import { ChatWindow } from './components/ChatWindow';

function App() {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const savedUsername = localStorage.getItem('chat_username');
    if (savedUsername) {
      setUsername(savedUsername);
    }
  }, []);

  const handleUsernameSubmit = (name: string) => {
    setUsername(name);
    localStorage.setItem('chat_username', name);
  };

  const handleLogout = () => {
    setUsername(null);
    localStorage.removeItem('chat_username');
  };

  if (!username) {
    return <UsernamePrompt onSubmit={handleUsernameSubmit} />;
  }

  return <ChatWindow username={username} onLogout={handleLogout} />;
}

export default App;
