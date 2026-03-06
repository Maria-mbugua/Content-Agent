import React, { useState } from 'react';
import axios from 'axios';
import {
  Send,
  Plus,
  Layers,
  Calendar,
  Edit3,
  CheckCircle,
  Twitter,
  Linkedin,
  Sparkles,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE = "http://localhost:8000";

interface Post {
  id: number;
  topic: string;
  platform: string;
  final_content: string;
  status: string;
}

function App() {
  const [topic, setTopic] = useState('');
  const [platforms, setPlatforms] = useState(['LinkedIn', 'Twitter']);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('generate');

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/generate`, { topic, platforms });
      setPosts(res.data);
      setActiveTab('edit');
    } catch (err: any) {
      console.error(err);
      const errorMsg = err.response?.data?.detail || err.message || "Unknown error occurred";
      alert(`Generation failed: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <aside>
        <div className="logo">AI Content Agent</div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
          <button
            className={`btn-nav ${activeTab === 'generate' ? 'active' : ''}`}
            onClick={() => setActiveTab('generate')}
          >
            <Plus size={20} /> New Campaign
          </button>
          <button
            className={`btn-nav ${activeTab === 'edit' ? 'active' : ''}`}
            onClick={() => setActiveTab('edit')}
          >
            <Edit3 size={20} /> Drafts & Edits
          </button>
          <button
            className={`btn-nav ${activeTab === 'schedule' ? 'active' : ''}`}
            onClick={() => setActiveTab('schedule')}
          >
            <Calendar size={20} /> Scheduled
          </button>
        </nav>
      </aside>

      <main>
        <header className="navbar">
          <h1>{activeTab === 'generate' ? 'Create New Content' : 'Review & Pipeline'}</h1>
          <div className="user-profile">
            <Sparkles className="text-primary" /> Premium Plan
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'generate' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card"
            >
              <h2>What's the topic?</h2>
              <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
                Enter a topic or keywords, and our AI agents will handle the rest.
              </p>
              <input
                className="input-field"
                placeholder="e.g., The future of remote work in 2026..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                {['LinkedIn', 'Twitter', 'Instagram'].map(p => (
                  <label key={p} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={platforms.includes(p)}
                      onChange={() => {
                        setPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
                      }}
                    /> {p}
                  </label>
                ))}
              </div>

              <button className="btn-primary" onClick={handleGenerate} disabled={loading || !topic}>
                {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                {loading ? 'Agents are working...' : 'Generate Pipeline'}
              </button>
            </motion.div>
          )}

          {activeTab === 'edit' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="post-grid"
            >
              {posts.map(post => (
                <div key={post.id} className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span className={`platform-tag ${post.platform.toLowerCase()}`}>
                      {post.platform}
                    </span>
                    <CheckCircle size={18} className="text-success" />
                  </div>
                  <textarea
                    className="input-field"
                    style={{ height: '150px', background: 'transparent' }}
                    defaultValue={post.final_content}
                  />
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button className="btn-primary" style={{ flex: 1 }}>Schedule</button>
                    <button className="btn-secondary">Regenerate</button>
                  </div>
                </div>
              ))}
              {posts.length === 0 && <p>No drafts yet. Go to 'New Campaign' to start.</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <style>{`
        .btn-nav {
          background: transparent;
          border: none;
          color: var(--text-muted);
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          text-align: left;
          font-weight: 500;
          transition: all 0.2s;
        }
        .btn-nav:hover, .btn-nav.active {
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary);
        }
        .text-primary { color: var(--primary); }
        .text-muted { color: var(--text-muted); }
        .text-success { color: #10b981; }
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .btn-secondary {
          background: rgba(255, 255, 255, 0.05);
          color: white;
          border: 1px solid var(--border);
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}

export default App;
