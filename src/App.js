import React, { useState, useEffect } from 'react';

function App() {
  const [notes, setNotes] = useState([]);
  const [activeNote, setActiveNote] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem('notes')) || [];
    setNotes(savedNotes);
    if (savedNotes.length > 0) {
      setActiveNote(savedNotes[0].id);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const createNewNote = () => {
    const newNote = {
      id: Date.now(),
      title: 'Новая заметка',
      content: ''
    };
    setNotes([newNote, ...notes]);
    setActiveNote(newNote.id);
  };

  const updateNote = (updatedContent) => {
    setNotes(notes.map(note => {
      if (note.id === activeNote) {
        return {
          ...note,
          content: updatedContent,
          title: updatedContent.split('\n')[0] || 'Новая заметка'
        };
      }
      return note;
    }));
  };

  const deleteNote = (id) => {
    const updatedNotes = notes.filter(note => note.id !== id);
    setNotes(updatedNotes);
    
    if (activeNote === id) {
      setActiveNote(updatedNotes.length > 0 ? updatedNotes[0].id : null);
    }
  };

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeNoteData = notes.find(note => note.id === activeNote);

  return (
    <div style={styles.app}>
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <button style={styles.newNoteBtn} onClick={createNewNote}>
            + Новая заметка
          </button>
          <input
            type="text"
            placeholder="Поиск заметок..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
        </div>
        <div style={styles.notesList}>
          {filteredNotes.map(note => (
            <div
              key={note.id}
              style={{
                ...styles.noteItem,
                ...(activeNote === note.id ? styles.activeNoteItem : {})
              }}
              onClick={() => setActiveNote(note.id)}
            >
              <div style={styles.noteTitle}>{note.title}</div>
              <button
                style={styles.deleteBtn}
                onClick={(e) => {
                  e.stopPropagation();
                  deleteNote(note.id);
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div style={styles.main}>
        {activeNoteData ? (
          <textarea
            style={styles.noteEditor}
            value={activeNoteData.content}
            onChange={(e) => updateNote(e.target.value)}
            placeholder="Начните писать свою заметку..."
          />
        ) : (
          <div style={styles.noNotes}>
            <p>Нет заметок. Создайте новую!</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  app: {
    display: 'flex',
    height: '100vh',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif'
  },
  sidebar: {
    width: '300px',
    backgroundColor: '#2c3e50',
    color: 'white',
    display: 'flex',
    flexDirection: 'column'
  },
  sidebarHeader: {
    padding: '20px',
    borderBottom: '1px solid #34495e'
  },
  newNoteBtn: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
    marginBottom: '15px'
  },
  searchInput: {
    width: '100%',
    padding: '8px',
    border: 'none',
    borderRadius: '5px',
    fontSize: '14px'
  },
  notesList: {
    flex: 1,
    overflowY: 'auto'
  },
  noteItem: {
    padding: '15px 20px',
    borderBottom: '1px solid #34495e',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    transition: 'background-color 0.2s'
  },
  activeNoteItem: {
    backgroundColor: '#3498db'
  },
  noteTitle: {
    flex: 1,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '2px 6px',
    borderRadius: '3px'
  },
  main: {
    flex: 1,
    padding: '20px',
    backgroundColor: 'white'
  },
  noteEditor: {
    width: '100%',
    height: '100%',
    border: 'none',
    resize: 'none',
    fontSize: '16px',
    lineHeight: '1.5',
    fontFamily: 'inherit',
    padding: '10px'
  },
  noNotes: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    color: '#7f8c8d',
    fontSize: '18px'
  }
};

export default App;