import { useState, useEffect } from 'react';
import './App.css';
import LinkForm from './components/LinkForm';
import type { LinkItem } from './components/LinkForm';
import LinkList from './components/LinkList';
import SearchBar from './components/SearchBar';

const LOCAL_KEY = 'links-vault';

function App() {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [editing, setEditing] = useState<LinkItem | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_KEY);
    if (stored) setLinks(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(links));
  }, [links]);

  const handleSave = (link: LinkItem) => {
    setLinks(prev => {
      const exists = prev.find(l => l.id === link.id);
      if (exists) {
        return prev.map(l => (l.id === link.id ? link : l));
      }
      return [link, ...prev];
    });
    setEditing(null);
  };

  const handleEdit = (link: LinkItem) => setEditing(link);
  const handleCancelEdit = () => setEditing(null);
  const handleDelete = (id: string) => setLinks(prev => prev.filter(l => l.id !== id));

  const filteredLinks = links.filter(link => {
    const q = search.toLowerCase();
    return (
      link.title.toLowerCase().includes(q) ||
      link.url.toLowerCase().includes(q) ||
      link.description.toLowerCase().includes(q) ||
      (link.tags && link.tags.some(tag => tag.toLowerCase().includes(q)))
    );
  });

  return (
    <div className="vault-container">
      <h1>Links Vault</h1>
      <SearchBar value={search} onChange={setSearch} />
      <LinkForm onSave={handleSave} editingLink={editing} onCancelEdit={handleCancelEdit} />
      <LinkList links={filteredLinks} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default App;
