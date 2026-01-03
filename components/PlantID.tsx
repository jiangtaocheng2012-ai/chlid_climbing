
import React, { useState, useRef } from 'react';
import { identifyPlantFromImage } from '../services/gemini';
import { PlantInfo } from '../types';

const PlantID: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PlantInfo | null>(null);
  const [error, setError] = useState<React.ReactNode | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = (reader.result as string).split(',')[1];
      setImage(reader.result as string);
      
      try {
        const plantInfo = await identifyPlantFromImage(base64String);
        setResult(plantInfo);
      } catch (err) {
        // 针对内地网络环境的特殊提示
        setError(
          <div className="space-y-2">
            <p>哎呀，连接不到AI实验室了...</p>
            <p className="text-xs opacity-80">由于AI服务位于海外，请确保您的网络环境可以访问 Google 服务，或稍后再试。</p>
          </div>
        );
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">自然小侦探</h2>
        <p className="text-gray-500 text-sm mt-1">拍张照片，让AI识别植物并讲述趣味小知识</p>
      </div>

      {!image ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="aspect-square w-full border-4 border-dashed border-emerald-100 rounded-[40px] flex flex-col items-center justify-center gap-4 bg-emerald-50/30 cursor-pointer active:scale-[0.99] transition-all"
        >
          <div className="bg-white p-6 rounded-full shadow-lg text-emerald-600">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <span className="text-emerald-700 font-bold">点击拍照识别植物</span>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            capture="environment"
            onChange={handleFileChange} 
          />
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="relative">
            <img src={image} alt="Selected" className="w-full h-72 object-cover rounded-[40px] shadow-xl" />
            <button 
                onClick={reset}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-emerald-600 p-2 rounded-full shadow-lg"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
          </div>

          {loading && (
            <div className="flex flex-col items-center gap-6 py-10">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs">🌱</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-emerald-700 font-bold animate-pulse">正在连线 AI 植物专家...</p>
                <p className="text-gray-400 text-[10px] mt-1 italic">正在从大自然数据库中匹配...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-600 p-6 rounded-[30px] text-center border border-red-100 shadow-sm animate-in shake duration-500">
              <div className="text-sm mb-4">{error}</div>
              <button onClick={() => fileInputRef.current?.click()} className="bg-white px-6 py-2 rounded-full text-xs font-bold shadow-sm border border-red-100 active:scale-95 transition-all">换张照片再试一次</button>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-in slide-in-from-bottom duration-700 pb-10">
              <div className="text-center">
                <h3 className="text-3xl font-black text-gray-800 mb-1">{result.name}</h3>
                <p className="text-emerald-600 font-bold italic text-sm">{result.scientificName}</p>
              </div>

              <div className="bg-white p-6 rounded-[32px] border border-gray-50 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                    </div>
                    <h4 className="font-bold text-gray-700">植物档案</h4>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{result.description}</p>
              </div>

              <div className="bg-gradient-to-br from-orange-400 to-orange-500 p-6 rounded-[32px] text-white shadow-lg relative overflow-hidden">
                <div className="absolute -bottom-4 -right-4 opacity-20 rotate-12">
                     <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 00-2 0v1a2 2 0 002 2h2a2 2 0 002-2v-1a1 1 0 00-2 0v1H8z" />
                     </svg>
                </div>
                <h4 className="font-black mb-2 flex items-center gap-2 italic uppercase tracking-wider">
                   Knowledge for Kids
                </h4>
                <p className="font-medium text-orange-50 leading-relaxed">{result.funFact}</p>
              </div>

              <button 
                onClick={reset}
                className="w-full bg-emerald-600 text-white py-5 rounded-[24px] font-black shadow-xl shadow-emerald-100 active:scale-95 transition-all"
              >
                继续识别新植物
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PlantID;
