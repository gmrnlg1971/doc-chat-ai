"use client";
import styles from './Sidebar.module.css';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <div className={styles.logo}></div>
        <h2>DocChat AI</h2>
      </div>
      
      <div className={styles.section}>
        <h3>Recent Documents</h3>
        <ul className={styles.docList}>
          <li className={styles.active}>Annual_Report_2025.pdf</li>
          <li>Q3_Financials.pdf</li>
          <li>Employee_Handbook.pdf</li>
        </ul>
      </div>
      
      <div className={styles.spacer}></div>
      
      <button className={styles.newChatBtn}>
        + New Conversation
      </button>
    </aside>
  );
}
