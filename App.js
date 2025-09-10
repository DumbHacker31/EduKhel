import React, { useState, useEffect, useRef } from 'react';

// --- SVG COMPONENTS (Web Compatible) ---
const KonarkWheelIcon = ({ opacity = 0.1 }) => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" style={{ opacity }}>
    <circle cx="50" cy="50" r="45" fill="none" stroke="#795548" strokeWidth="2" />
    <circle cx="50" cy="50" r="10" fill="#795548" />
    {Array.from({ length: 24 }).map((_, i) => (
      <line
        key={i}
        x1="50"
        y1="50"
        x2="50"
        y2="5"
        stroke="#795548"
        strokeWidth="1.5"
        transform={`rotate(${(360 / 24) * i}, 50, 50)`}
      />
    ))}
  </svg>
);

const TreeIcon = () => (
    <svg width="100" height="140" viewBox="0 0 50 70">
        <path d="M25 70 V30 M25 40 L15 30 M25 50 L35 40 M25 30 C 15 30, 15 10, 25 10 C 35 10, 35 30, 25 30 Z" stroke="#795548" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const LeafIcon = ({ style }) => (
    <div style={style}>
        <svg width="25" height="25" viewBox="0 0 100 100">
            <path d="M 50 100 C 20 80, 20 40, 50 0 C 80 40, 80 80, 50 100 Z" fill="#4CAF50" />
        </svg>
    </div>
);

const BadgeIcon = ({ children }) => (
    <div style={{ position: 'relative', width: 70, height: 80 }}>
        <svg width="70" height="80" viewBox="0 0 70 80">
            <path d="M 10 0 L 60 0 L 65 10 L 65 50 C 65 70, 35 80, 35 80 C 35 80, 5 70, 5 50 L 5 10 Z" fill="#A1887F" stroke="#795548" strokeWidth="2" />
        </svg>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'white', fontSize: 24 }}>
            {children}
        </div>
    </div>
);

const RootIcon = ({ glowing }) => {
    return (
        <div style={glowing ? styles.glowingRoot : {}}>
             <style>{`
                @keyframes glow {
                    0% { filter: drop-shadow(0 0 2px #81C784); }
                    50% { filter: drop-shadow(0 0 8px #4CAF50); }
                    100% { filter: drop-shadow(0 0 2px #81C784); }
                }
            `}</style>
            <svg width="30" height="30" viewBox="0 0 100 100">
                <path d="M50 0 V30 L30 50 M50 30 L70 50 M30 50 L20 70 M30 50 L40 70 M70 50 L60 80" stroke="#4CAF50" strokeWidth="5" fill="none" strokeLinecap="round" />
            </svg>
        </div>
    );
};

// --- DESIGN SYSTEM (UPDATED COLORS) ---
const COLORS = {
  primaryBrown: '#795548',      // Deeper brown from tree trunk in logo
  sandstoneBeige: '#FFFFFF',   // Main background is now pure white to match logo
  lightBeige: '#F9F8F6',      // A very light beige for accents and buttons
  buttonTextColor: '#F9F8F6', // Off-white text for dark buttons
  leafyGreen: '#4CAF50',     // Vibrant green from leaves in logo
  darkGreen: '#388E3C',      // A darker shade for contrast
  deepBlue: '#2C3E50',       // Modern deep blue from "UTKALIX" text
  white: '#FFFFFF',
  textPrimary: '#3E2723',      // Darkest brown for high-contrast text
  textSecondary: '#A1887F',   // Lighter brown from tagline in logo
  borderColor: '#E0E0E0',
  carvedEdge: '#A1887F'
};


const FONTS = {
  heading: 'Georgia, serif',
  body: 'Helvetica, sans-serif',
};

// --- REUSABLE COMPONENTS ---

const CarvedStoneButton = ({ title, onClick }) => {
    const [isHovered, setIsHovered] = useState(false);
    const buttonStyle = {
      ...styles.carvedButton,
      boxShadow: isHovered ? '0px 6px 10px rgba(0,0,0,0.35)' : '0px 4px 5px rgba(0,0,0,0.3)',
      transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
    };

    return (
        <button
            onClick={onClick}
            style={buttonStyle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <span style={styles.carvedButtonText}>{title}</span>
        </button>
    );
};

const ProgressTree = ({ progress = 0 }) => {
    const leafCount = Math.floor(progress / 10);

    return (
        <div style={styles.treeContainer}>
            <TreeIcon />
            {Array.from({ length: 10 }).map((_, index) => {
                const isActive = index < leafCount;
                const leafStyle = {
                    ...styles.leafBase,
                    opacity: isActive ? 1 : 0,
                    transform: `scale(${isActive ? 1 : 0}) rotate(${(index * 45) % 360}deg) translateX(${(index % 2 === 0 ? -1 : 1) * (20 + (index * 3 % 10))}px) translateY(${-70 + (index * 5 % 20)}px)`,
                    transition: `all 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55) ${index * 0.1}s`,
                };
                return <LeafIcon key={index} style={leafStyle} />;
            })}
        </div>
    );
};

const BadgeEmblem = ({ name, icon }) => (
    <div style={styles.badgeContainer}>
        <BadgeIcon>{icon}</BadgeIcon>
        <span style={styles.badgeName}>{name}</span>
    </div>
);

const AchievementPopup = ({ visible, onDismiss, title, badgeName }) => {
    const popupStyle = {
        ...styles.popupContainer,
        transform: `scale(${visible ? 1 : 0})`,
        opacity: visible ? 1 : 0,
        transition: 'transform 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55), opacity 0.2s ease-out',
    };

    return (
        <div style={visible ? styles.popupOverlay : {display: 'none'}} onClick={onDismiss}>
            <div style={popupStyle} onClick={(e) => e.stopPropagation()}>
                <span style={styles.popupTitle}>{title}</span>
                <BadgeEmblem name={badgeName} icon="🏆" />
                <p style={styles.popupSubtitle}>Keep up the great work!</p>
            </div>
        </div>
    );
};


// --- SCREENS ---

const LandingScreen = ({ setScreen }) => (
  <div style={styles.container}>
    <div style={styles.landingBackground}>
        <div style={styles.landingBgMotif}>
          <KonarkWheelIcon />
        </div>
        <div style={styles.overlay}>
          <h1 style={styles.logoText}>UTKALIX</h1>
          <p style={styles.tagline}>Ancient Roots, Modern Routes</p>
          <div style={styles.buttonContainer}>
            <CarvedStoneButton title="Learn" onClick={() => setScreen('StudentDashboard')} />
            <CarvedStoneButton title="Teach" onClick={() => setScreen('TeacherDashboard')} />
            <CarvedStoneButton title="Play" onClick={() => setScreen('Lesson')} />
          </div>
        </div>
    </div>
  </div>
);

const StudentDashboardScreen = ({ setScreen }) => (
  <div style={styles.dashboardContainer}>
    <div style={styles.sidebar}>
       {['📚', '✔️', '🏆', '🛡️'].map((icon, i) => (
         <button key={i} style={styles.sidebarButton} onClick={() => { if (i === 0) setScreen('Lesson')}}>
            <span style={styles.sidebarIcon}>{icon}</span>
         </button>
       ))}
    </div>
    <div style={styles.mainContent}>
      <h2 style={styles.header}>Your Learning Journey</h2>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Progress</h3>
        <ProgressTree progress={75} />
        <p style={styles.progressText}>75% of your path is complete!</p>
      </div>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Achievements</h3>
        <div style={styles.badgeGrid}>
          <BadgeEmblem name="Math Whiz" icon="🧮" />
          <BadgeEmblem name="Grammar Guru" icon="✍️" />
          <BadgeEmblem name="History Buff" icon="📜" />
        </div>
      </div>
    </div>
  </div>
);

const TeacherDashboardScreen = ({ setScreen }) => (
    <div style={styles.dashboardContainer}>
        <div style={styles.sidebar}>
            {['📊', '🧑‍🏫', '📝'].map((icon, i) => (
                <button key={i} style={styles.sidebarButton}>
                    <span style={styles.sidebarIcon}>{icon}</span>
                </button>
            ))}
        </div>
        <div style={styles.mainContent}>
            <h2 style={styles.header}>Teacher Dashboard</h2>
            <div style={{ ...styles.card, backgroundColor: COLORS.primaryBrown }}>
                <h3 style={{ ...styles.cardTitle, color: COLORS.sandstoneBeige }}>Class Progress</h3>
                <div style={styles.heatmap}>
                    {Array.from({ length: 50 }).map((_, i) => (
                        <div key={i} style={{ ...styles.heatmapCell, backgroundColor: `rgba(76, 175, 80, ${0.1 + Math.random() * 0.9})` }} />
                    ))}
                </div>
            </div>
            <div style={styles.card}>
                <h3 style={styles.cardTitle}>Assignments</h3>
                <div style={styles.assignmentRow}>
                    <span style={styles.bodyText}>History Chapter 4 Quiz</span>
                    <span style={{ ...styles.bodyText, color: COLORS.deepBlue }}>Due: Tomorrow</span>
                </div>
                 <div style={styles.assignmentRow}>
                    <span style={styles.bodyText}>Algebra Worksheet</span>
                    <span style={{ ...styles.bodyText, color: COLORS.darkGreen }}>Graded</span>
                </div>
            </div>
        </div>
    </div>
);

const LessonScreen = ({ setScreen }) => {
    const [popupVisible, setPopupVisible] = useState(false);
    return (
        <div style={styles.lessonContainer}>
            <div style={styles.lessonAccentTop} />
            <div style={{ flex: 1, overflowY: 'auto', padding: '50px 20px 20px 20px' }}>
                <h2 style={styles.lessonQuestion}>What is the capital of Odisha?</h2>
                {['Bhubaneswar', 'Cuttack', 'Puri', 'Rourkela'].map(option => (
                    <button key={option} style={styles.optionButton} onClick={() => setPopupVisible(true)}>
                        <span style={styles.optionText}>{option}</span>
                    </button>
                ))}
            </div>
            <button style={styles.backButton} onClick={() => setScreen('StudentDashboard')}>
                <span style={styles.backButtonText}>← Back to Dashboard</span>
            </button>
            <div style={styles.lessonAccentBottom} />
            <AchievementPopup 
                visible={popupVisible} 
                onDismiss={() => setPopupVisible(false)} 
                title="Streak Achieved!"
                badgeName="5-Day Learner"
            />
        </div>
    );
};


// --- MAIN APP ---

export default function App() {
  const [currentScreen, setScreen] = useState('Landing');
  const [isOffline, setIsOffline] = useState(true); // Default to on for demo

  const renderScreen = () => {
    switch (currentScreen) {
      case 'StudentDashboard':
        return <StudentDashboardScreen setScreen={setScreen} />;
      case 'TeacherDashboard':
        return <TeacherDashboardScreen setScreen={setScreen} />;
      case 'Lesson':
        return <LessonScreen setScreen={setScreen} />;
      default:
        return <LandingScreen setScreen={setScreen} />;
    }
  };

  return (
    <div style={styles.fullScreen}>
      {renderScreen()}
      <footer style={styles.footer}>
          <span style={styles.footerText}>Utkalix Prototype</span>
          <div style={styles.offlineIndicator}>
              <RootIcon glowing={isOffline} />
              <span style={styles.offlineText}>{isOffline ? "Offline Ready" : "Online"}</span>
          </div>
      </footer>
    </div>
  );
}

// --- STYLESHEET (React CSS-in-JS) ---

const styles = {
  // Core
  fullScreen: { height: '100vh', backgroundColor: COLORS.sandstoneBeige, fontFamily: FONTS.body, display: 'flex', flexDirection: 'column', position: 'relative' },
  container: { flex: 1, display: 'flex', flexDirection: 'column' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    textAlign: 'center',
  },
  // Typography
  logoText: { fontFamily: FONTS.heading, fontSize: 'clamp(36px, 6vw, 52px)', color: COLORS.deepBlue, letterSpacing: 2, margin: 0, fontWeight: 'bold' },
  tagline: { fontFamily: FONTS.body, fontSize: 'clamp(16px, 2vw, 18px)', color: COLORS.textSecondary, marginTop: 8, marginBottom: 50 },
  header: { fontFamily: FONTS.heading, fontSize: 32, color: COLORS.primaryBrown, marginBottom: 20 },
  cardTitle: { fontFamily: FONTS.heading, fontSize: 22, color: COLORS.deepBlue, marginBottom: 15, marginTop: 0 },
  bodyText: { fontFamily: FONTS.body, fontSize: 16, color: COLORS.textPrimary },
  progressText: { fontFamily: FONTS.body, textAlign: 'center', marginTop: 10, color: COLORS.darkGreen, fontSize: 16 },

  // Landing Screen
  landingBackground: { flex: 1, position: 'relative', display: 'flex' },
  landingBgMotif: { position: 'absolute', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  buttonContainer: { display: 'flex', flexDirection: 'row', justifyContent: 'space-around', width: '100%', maxWidth: 450, gap: '15px' },

  // Carved Button
  carvedButton: {
    backgroundColor: COLORS.primaryBrown,
    padding: '15px 25px',
    borderRadius: 12,
    border: `2px solid ${COLORS.carvedEdge}`,
    cursor: 'pointer',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  carvedButtonText: { color: COLORS.buttonTextColor, fontFamily: FONTS.heading, fontSize: 18, userSelect: 'none' },

  // Dashboard
  dashboardContainer: { display: 'flex', flexDirection: 'row', flex: 1, overflow: 'hidden' },
  sidebar: { width: 70, backgroundColor: COLORS.white, paddingTop: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '2px 0 10px rgba(0,0,0,0.05)', borderRight: `1px solid ${COLORS.borderColor}` },
  sidebarButton: { background: 'none', border: 'none', cursor: 'pointer', padding: 0, margin: 0 },
  sidebarIcon: { fontSize: 30, padding: '15px 0' },
  mainContent: { flex: 1, padding: 20, overflowY: 'auto', backgroundColor: COLORS.sandstoneBeige },
  card: { backgroundColor: COLORS.white, borderRadius: 12, padding: 20, marginBottom: 20, boxShadow: '0 2px 5px rgba(0,0,0,0.05)', border: `1px solid ${COLORS.borderColor}` },
  
  // Progress Tree
  treeContainer: { height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  leafBase: { position: 'absolute' },
  
  // Badges
  badgeGrid: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '10px' },
  badgeContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', width: 80 },
  badgeName: { fontFamily: FONTS.body, color: COLORS.textSecondary, fontSize: 12, marginTop: 5, textAlign: 'center' },

  // Teacher Dashboard
  heatmap: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap' },
  heatmapCell: { width: 20, height: 20, margin: 2, borderRadius: 4 },
  assignmentRow: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${COLORS.borderColor}` },

  // Lesson Screen
  lessonContainer: { flex: 1, backgroundColor: COLORS.white, display: 'flex', flexDirection: 'column' },
  lessonAccentTop: { height: 30, backgroundColor: COLORS.lightBeige, borderBottomLeftRadius: 20, borderBottomRightRadius: 20, borderBottom: `1px solid ${COLORS.borderColor}` },
  lessonAccentBottom: { height: 30, backgroundColor: COLORS.lightBeige, borderTopLeftRadius: 20, borderTopRightRadius: 20, borderTop: `1px solid ${COLORS.borderColor}` },
  lessonQuestion: { fontFamily: FONTS.heading, fontSize: 28, color: COLORS.textPrimary, textAlign: 'center', marginBottom: 40 },
  optionButton: { backgroundColor: COLORS.lightBeige, padding: 20, borderRadius: 12, marginBottom: 15, border: `1px solid ${COLORS.borderColor}`, width: '100%', textAlign: 'left', cursor: 'pointer', transition: 'background-color 0.2s ease' },
  optionText: { fontFamily: FONTS.body, fontSize: 18, color: COLORS.deepBlue },
  backButton: { padding: 20, textAlign: 'center', background: 'none', border: 'none', cursor: 'pointer' },
  backButtonText: { fontFamily: FONTS.body, fontSize: 16, color: COLORS.textSecondary },

  // Popup
  popupOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  popupContainer: { backgroundColor: COLORS.white, borderRadius: 20, padding: 30, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '90%', maxWidth: 350, boxShadow: '0 10px 20px rgba(0,0,0,0.3)', border: `2px solid ${COLORS.leafyGreen}` },
  popupTitle: { fontFamily: FONTS.heading, fontSize: 24, color: COLORS.deepBlue, marginBottom: 10 },
  popupSubtitle: { fontFamily: FONTS.body, fontSize: 16, color: COLORS.textSecondary, marginTop: 10 },

  // Footer & Offline Indicator
  footer: { height: 40, backgroundColor: 'rgba(255,255,255,0.8)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 15px', borderTop: `1px solid ${COLORS.borderColor}`, boxSizing: 'border-box' },
  footerText: { fontFamily: FONTS.body, color: COLORS.textSecondary, fontSize: 14 },
  offlineIndicator: { display: 'flex', alignItems: 'center' },
  offlineText: { fontFamily: FONTS.body, color: COLORS.darkGreen, marginLeft: 5, fontWeight: 'bold', fontSize: 14 },
  glowingRoot: { animation: 'glow 3s infinite ease-in-out' },
};

