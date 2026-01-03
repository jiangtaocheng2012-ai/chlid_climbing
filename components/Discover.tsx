
import React, { useState, useMemo, useRef } from 'react';
import { HIKING_SPOTS } from '../constants';
import { HikingSpot } from '../types';

interface DiscoverProps {
  completedIds: string[];
  toggleComplete: (id: string) => void;
}

const Discover: React.FC<DiscoverProps> = ({ completedIds, toggleComplete }) => {
  const [selectedSpot, setSelectedSpot] = useState<HikingSpot | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('全部');
  const [selectedDifficulty, setSelectedDifficulty] = useState('全部');
  const [showCelebration, setShowCelebration] = useState(false);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const regions = useMemo(() => {
    const r = Array.from(new Set(HIKING_SPOTS.map(s => s.region)));
    return ['全部', ...r];
  }, []);

  const filteredSpots = useMemo(() => {
    return HIKING_SPOTS.filter(spot => {
      const matchesSearch = spot.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           spot.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRegion = selectedRegion === '全部' || spot.region === selectedRegion;
      const matchesDifficulty = selectedDifficulty === '全部' || spot.difficulty === selectedDifficulty;
      return matchesSearch && matchesRegion && matchesDifficulty;
    });
  }, [searchQuery, selectedRegion, selectedDifficulty]);

  const handleShare = async (spot: HikingSpot) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `推荐一个超赞的亲子爬山地：${spot.name}`,
          text: `“${spot.experience}” 快带孩子一起来挑战吧！`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled or failed', err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(`${spot.name}: ${spot.experience} - 来自杭州亲子爬山趣`);
      alert('链接已复制，去发给好友吧！');
    }
  };

  const handleCheckIn = (id: string) => {
    const isFirstTime = !completedIds.includes(id);
    toggleComplete(id);
    if (isFirstTime) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const index = Math.round(scrollRef.current.scrollLeft / scrollRef.current.offsetWidth);
      setCurrentImgIndex(index);
    }
  };

  const completedCount = completedIds.length;
  const progressPercent = Math.min(100, (completedCount / 52) * 100);

  if (selectedSpot) {
    const isCompleted = completedIds.includes(selectedSpot.id);

    return (
      <div className="animate-in fade-in slide-in-from-bottom duration-500 bg-white min-h-screen pb-20 fixed inset-0 z-[60] overflow-y-auto">
        {showCelebration && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
            <div className="bg-white/90 backdrop-blur-xl p-8 rounded-[40px] shadow-2xl border-4 border-emerald-500 animate-bounce text-center">
              <span className="text-6xl mb-4 block">🏅</span>
              <h4 className="text-2xl font-black text-emerald-600">打卡成功！</h4>
              <p className="text-emerald-800 font-bold mt-2">又向大自然迈进了一步</p>
            </div>
          </div>
        )}

        {/* 顶部多图画廊 */}
        <div className="relative h-[45vh] w-full overflow-hidden">
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex h-full w-full overflow-x-auto snap-x snap-mandatory no-scrollbar"
          >
            {selectedSpot.imageUrls.map((url, i) => (
              <div key={i} className="min-w-full h-full snap-center">
                <img 
                  src={url} 
                  alt={`${selectedSpot.name} - ${i + 1}`} 
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
            {selectedSpot.imageUrls.map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-300 ${currentImgIndex === i ? 'w-6 bg-white' : 'w-1.5 bg-white/50'}`}
              />
            ))}
          </div>

          <div className="absolute top-6 left-6 right-6 flex justify-between z-20">
            <button 
                onClick={() => setSelectedSpot(null)}
                className="bg-black/20 backdrop-blur-md text-white p-2 rounded-full hover:bg-black/40 transition-all shadow-lg"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <button 
                onClick={() => handleShare(selectedSpot)}
                className="bg-white text-emerald-600 p-2.5 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
            </button>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-6 pt-12 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10">
            <div className="flex items-center gap-2 mb-2">
                {Array.from({ length: selectedSpot.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
                {isCompleted && <span className="ml-auto bg-emerald-500 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-tighter">已完成打卡</span>}
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">{selectedSpot.name}</h2>
            <div className="flex gap-2">
                {selectedSpot.highlights.map((h, i) => (
                    <span key={i} className="px-2 py-0.5 bg-white/20 backdrop-blur-sm text-white text-[10px] rounded-md font-medium">#{h}</span>
                ))}
            </div>
          </div>
        </div>
        
        <div className="p-6 space-y-8 -mt-6 bg-white rounded-t-[32px] relative z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
          <button 
            onClick={() => handleCheckIn(selectedSpot.id)}
            className={`w-full py-5 rounded-[24px] font-black text-lg shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 ${
              isCompleted 
                ? 'bg-emerald-50 text-emerald-600 border-2 border-emerald-100' 
                : 'bg-emerald-600 text-white shadow-emerald-200 shadow-lg'
            }`}
          >
            {isCompleted ? '已完成打卡 · 点此取消' : '完成本次爬山 · 立即打卡'}
          </button>

          <div className="flex justify-around py-4 border-b border-gray-100">
            <div className="text-center">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">距离</p>
                <p className="font-bold text-gray-800">{selectedSpot.distance}</p>
            </div>
            <div className="text-center">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">自驾</p>
                <p className="font-bold text-gray-800">{selectedSpot.duration}</p>
            </div>
            <div className="text-center">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">难度</p>
                <p className={`font-bold ${selectedSpot.difficulty === '简单' ? 'text-emerald-500' : 'text-orange-500'}`}>{selectedSpot.difficulty}</p>
            </div>
          </div>

          <section>
            <h3 className="text-xl font-bold text-gray-800 mb-4">体验心得 💬</h3>
            <div className="bg-emerald-50/50 p-5 rounded-3xl border border-emerald-100 italic font-medium text-gray-700">
                “ {selectedSpot.experience} ”
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-gray-800 mb-4">宝贝必去原因 ✨</h3>
            <div className="space-y-3">
              {selectedSpot.childFriendlyReasons.map((reason, idx) => (
                <div key={idx} className="flex gap-4 items-start bg-gray-50 p-4 rounded-2xl">
                  <span className="text-emerald-600 font-black">0{idx+1}</span>
                  <span className="text-gray-600 font-medium">{reason}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="pb-10">
            <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">--- 更多实拍 ---</h3>
            <div className="grid grid-cols-2 gap-3">
              {selectedSpot.imageUrls.slice(1).map((url, i) => (
                <img key={i} src={url} className="w-full h-40 object-cover rounded-3xl" loading="lazy" />
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* 顶部挑战卡片 */}
      <div className="bg-emerald-600 p-6 rounded-[32px] shadow-2xl text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
                <h2 className="text-2xl font-black tracking-tighter italic">52 WEEK CHALLENGE</h2>
                <p className="text-emerald-100 text-[10px] font-bold opacity-80">杭州亲子爬山年度打卡计划</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl border border-white/20">
                <span className="block text-xl font-black text-center">{completedCount}</span>
                <span className="text-[9px] font-bold opacity-70 uppercase tracking-tighter">STATIONS</span>
            </div>
          </div>
          <div className="h-4 bg-white/20 rounded-full p-1">
            <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <div className="flex justify-between mt-2 text-[10px] font-bold opacity-60">
            <span>探索进度</span>
            <span>{completedCount} / 52</span>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-40 bg-[#f8fafc]/95 backdrop-blur-md py-3 space-y-4">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="搜索你想去的地方..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-3xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm"
          />
          <svg className="w-5 h-5 absolute left-5 top-4.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {regions.map(region => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                selectedRegion === region ? 'bg-emerald-600 text-white shadow-lg' : 'bg-white text-gray-500 border border-gray-100'
              }`}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredSpots.map((spot) => {
          const isDone = completedIds.includes(spot.id);
          return (
            <div 
              key={spot.id} 
              onClick={() => setSelectedSpot(spot)}
              className={`bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-xl transition-all active:scale-[0.98] border-2 ${isDone ? 'border-emerald-500/20' : 'border-transparent'}`}
            >
              <div className="relative h-56">
                <img src={spot.imageUrls[0]} alt={spot.name} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute top-5 left-5">
                    <span className="px-3 py-1.5 bg-black/30 backdrop-blur-md text-white text-[10px] font-black rounded-xl">
                        {spot.difficulty}
                    </span>
                </div>
                {isDone && (
                    <div className="absolute top-5 right-5 bg-emerald-500 text-white p-2 rounded-full shadow-lg">
                         <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-800">{spot.name}</h3>
                  <span className="text-yellow-400 font-bold text-sm">★ {spot.rating}.0</span>
                </div>
                <p className="text-gray-400 text-xs line-clamp-1 italic mb-4">“{spot.experience}”</p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                  <div className="flex gap-4">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{spot.region}</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{spot.duration}</span>
                  </div>
                  <span className="text-emerald-600 text-xs font-black">VIEW DETAILS →</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Discover;
