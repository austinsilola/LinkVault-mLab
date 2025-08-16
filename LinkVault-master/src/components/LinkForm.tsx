import React, { useState, useEffect } from 'react';

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  description: string;
  tags?: string[];
}

interface LinkFormProps {
  onSave: (link: LinkItem) => void;
  editingLink?: LinkItem | null;
  onCancelEdit?: () => void;
}

const initialState = { title: '', url: '', description: '', tags: '' };

const LinkForm: React.FC<LinkFormProps> = ({ onSave, editingLink, onCancelEdit }) => {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editingLink) {
      setForm({
        title: editingLink.title,
        url: editingLink.url,
        description: editingLink.description,
        tags: editingLink.tags ? editingLink.tags.join(', ') : '',
      });
    } else {
      setForm(initialState);
    }
  }, [editingLink]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.url) return;
    const tagsArr = form.tags.split(',').map(t => t.trim()).filter(Boolean);
    onSave({
      id: editingLink?.id || Date.now().toString(),
      title: form.title,
      url: form.url,
      description: form.description,
      tags: tagsArr.length ? tagsArr : undefined,
    });
    setForm(initialState);
  };

  return (
    <form className="link-form" onSubmit={handleSubmit}>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
      />
      <input
        name="url"
        value={form.url}
        onChange={handleChange}
        placeholder="URL"
        required
        type="url"
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
      />
      <input
        name="tags"
        value={form.tags}
        onChange={handleChange}
        placeholder="Tags (comma separated)"
      />
      <div className="form-actions">
        <button type="submit">{editingLink ? 'Update' : 'Add'} Link</button>
        {editingLink && onCancelEdit && (
          <button type="button" onClick={onCancelEdit} className="cancel-btn">Cancel</button>
        )}
      </div>
    </form>
  );
};

export default LinkForm;
