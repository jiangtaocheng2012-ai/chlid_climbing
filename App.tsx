
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Discover from './components/Discover';
import PlantID from './components/PlantID';
import Tips from './components/Tips';
import { TabType } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.DISCOVER);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Check if this is a first-time user for splash screen
    const splashSeen = sessionStorage.getItem('hz_hiking_splash_seen');
    if (splashSeen) {
      setShowSplash(false);
    } else {
      const timer = setTimeout(() => {
        setShowSplash(false);
        sessionStorage.setItem('hz_hiking_splash_seen', 'true');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('hz_hiking_completed');
    if (saved) {
      try {
        setCompletedIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved hikes", e);
      }
    }
  }, []);

  const toggleComplete = (id: string) => {
    setCompletedIds(prev => {
      const next = prev.includes(id) 
        ? prev.filter(i => i !== id) 
        : [...prev, id];
      localStorage.setItem('hz_hiking_completed', JSON.stringify(next));
      return next;
    });
  };

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-emerald-600 z-[200] flex flex-col items-center justify-center text-white p-10 animate-out fade-out duration-500 delay-[2000ms]">
        <div className="w-32 h-32 bg-white/20 rounded-[40px] flex items-center justify-center mb-8 animate-bounce">
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
        </div>
        <h1 className="text-4xl font-black italic tracking-tighter mb-2">杭州亲子爬山趣</h1>
        <p className="text-emerald-100 font-medium tracking-widest opacity-80">陪伴孩子 探索自然</p>
        <div className="absolute bottom-16 w-12 h-1 bg-white/30 rounded-full overflow-hidden">
            <div className="h-full bg-white animate-[loading_2s_ease-in-out_infinite]"></div>
        </div>
        <style>{`
            @keyframes loading {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(100%); }
            }
        `}</style>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case TabType.DISCOVER:
        return <Discover completedIds={completedIds} toggleComplete={toggleComplete} />;
      case TabType.PLANT_ID:
        return <PlantID />;
      case TabType.TIPS:
        return <Tips />;
      default:
        return <Discover completedIds={completedIds} toggleComplete={toggleComplete} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
