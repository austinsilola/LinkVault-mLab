import React from 'react';
import type { LinkItem } from './LinkForm';

interface LinkListProps {
  links: LinkItem[];
  onEdit: (link: LinkItem) => void;
  onDelete: (id: string) => void;
}

const LinkList: React.FC<LinkListProps> = ({ links, onEdit, onDelete }) => {
  if (!links.length) return <p className="empty">No links saved.</p>;
  return (
    <ul className="link-list">
      {links.map(link => (
        <li key={link.id} className="link-item">
          <div className="link-main">
            <a href={link.url} target="_blank" rel="noopener noreferrer" className="link-title">{link.title}</a>
            <p className="link-desc">{link.description}</p>
            {link.tags && (
              <div className="link-tags">
                {link.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            )}
          </div>
          <div className="link-actions">
            <button onClick={() => onEdit(link)} className="edit-btn">Edit</button>
            <button onClick={() => onDelete(link.id)} className="delete-btn">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default LinkList;
