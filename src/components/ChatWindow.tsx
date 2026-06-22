"use client";
import { useState } from 'react';
import styles from './ChatWindow.module.css';
import DocumentUploader from './DocumentUploader';

export default function ChatWindow() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello! I am DocChat AI. Upload a document to start extracting insights.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);
    
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      setMessages(prev => [...prev, { role: data.role, text: data.text }]);
    } catch (err) {
      console.error("Chat API error:", err);
      setMessages(prev => [...prev, { role: 'assistant', text: 'Network error or server issue. Please try again.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className={styles.chatContainer}>
      <div className={styles.topBar}>
        <div className={styles.docInfo}>
          <span className={styles.statusDot}></span>
          <span>Annual_Report_2025.pdf</span>
        </div>
        <button className={styles.actionBtn}>Export PDF</button>
      </div>
      
      <div className={styles.messagesArea}>
        {messages.map((msg, i) => (
          <div key={i} className={`${styles.messageWrapper} ${msg.role === 'user' ? styles.userWrapper : styles.aiWrapper}`}>
            {msg.role === 'assistant' && <div className={styles.avatar}></div>}
            <div className={`${styles.message} ${msg.role === 'user' ? styles.userMsg : styles.aiMsg}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className={`${styles.messageWrapper} ${styles.aiWrapper}`}>
            <div className={styles.avatar}></div>
            <div className={`${styles.message} ${styles.aiMsg} ${styles.typingIndicator}`}>
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
      </div>
      
      <div className={styles.inputArea}>
        <DocumentUploader />
        <form onSubmit={handleSend} className={styles.form}>
          <input 
            type="text" 
            placeholder="Ask a question about your document..." 
            className={styles.input}
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={isTyping}
          />
          <button type="submit" className={styles.sendBtn} disabled={isTyping}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
