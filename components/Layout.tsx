
import React, { useState, useEffect } from 'react';
import { TabType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  const [showInstallGuide, setShowInstallGuide] = useState(false);

  useEffect(() => {
    // 检查是否已经在 standalone 模式运行
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone;
    if (!isStandalone) {
      // 如果不是在 App 模式下打开，且 3 秒后显示小提示
      const timer = setTimeout(() => setShowInstallGuide(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white shadow-xl relative overflow-x-hidden">
      {/* Header */}
      <header className="bg-emerald-600 text-white p-4 sticky top-0 z-50 flex justify-between items-center rounded-b-[24px] shadow-lg">
        <h1 className="text-xl font-black italic flex items-center gap-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
          </svg>
          亲子爬山趣
        </h1>
        
        <div className="flex items-center gap-2">
          {showInstallGuide && (
            <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold animate-pulse border border-white/30 flex items-center gap-1">
              <span>点击底部分享 ➔ “添加到主屏幕” 即可下载</span>
              <button onClick={() => setShowInstallGuide(false)} className="ml-1 opacity-60">✕</button>
            </div>
          )}
          <div className="bg-white/20 p-2 rounded-full backdrop-blur-md">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z" />
              </svg>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-32 p-4 bg-[#f8fafc]">
        {children}
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-sm bg-white/80 backdrop-blur-xl border border-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[32px] flex justify-around p-3 z-[100]">
        <button 
          onClick={() => onTabChange(TabType.DISCOVER)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === TabType.DISCOVER ? 'text-emerald-600 scale-110' : 'text-gray-400 opacity-60'}`}
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          <span className="text-[9px] font-black uppercase tracking-tighter">发现</span>
        </button>
        
        <button 
          onClick={() => onTabChange(TabType.PLANT_ID)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === TabType.PLANT_ID ? 'text-emerald-600 scale-110' : 'text-gray-400 opacity-60'}`}
        >
          <div className={`p-3 rounded-2xl -mt-8 shadow-2xl transition-all duration-500 ${activeTab === TabType.PLANT_ID ? 'bg-emerald-600 text-white rotate-[10deg]' : 'bg-white text-emerald-600 border border-emerald-50'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <span className="text-[9px] font-black uppercase tracking-tighter">识草</span>
        </button>

        <button 
          onClick={() => onTabChange(TabType.TIPS)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === TabType.TIPS ? 'text-emerald-600 scale-110' : 'text-gray-400 opacity-60'}`}
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 4.804A7.993 7.993 0 002 12a7.993 7.993 0 007 7.196V4.804z" />
            <path fillRule="evenodd" d="M11 4.804V19.196A7.993 7.993 0 0018 12a7.993 7.993 0 00-7-7.196z" clipRule="evenodd" />
          </svg>
          <span className="text-[9px] font-black uppercase tracking-tighter">锦囊</span>
        </button>
      </nav>
    </div>
  );
};

export default Layout;
