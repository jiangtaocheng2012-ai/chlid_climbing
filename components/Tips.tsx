
import React from 'react';
import { SAFETY_TIPS } from '../constants';

const Tips: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="relative h-48 rounded-3xl overflow-hidden shadow-lg">
        <img src="https://picsum.photos/seed/hiking-mom/800/400" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
          <h2 className="text-white text-2xl font-bold italic">“带上孩子，去山野里撒欢吧！”</h2>
        </div>
      </div>

      <section className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <span className="p-2 bg-emerald-100 rounded-lg">🎒</span>
            爬山装备清单
        </h3>
        <div className="grid grid-cols-2 gap-3">
            {[
                { icon: '👟', name: '防滑运动鞋' },
                { icon: '💧', name: '足量饮用水' },
                { icon: '🦟', name: '防蚊喷雾' },
                { icon: '🥨', name: '高能量零食' },
                { icon: '👕', name: '备用衣物' },
                { icon: '🩹', name: '便携药包' },
            ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-white border border-gray-100 p-3 rounded-2xl shadow-sm">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{item.name}</span>
                </div>
            ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <span className="p-2 bg-orange-100 rounded-lg">⚠️</span>
            安全与注意事项
        </h3>
        <div className="space-y-3">
          {SAFETY_TIPS.map((tip, idx) => (
            <div key={idx} className="flex gap-4 items-start bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <div className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    {idx + 1}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-emerald-600 text-white p-6 rounded-3xl shadow-xl space-y-3">
        <h4 className="text-lg font-bold">小贴士</h4>
        <p className="text-emerald-50 text-sm leading-relaxed">
            亲爱的妈妈，爬山不仅是锻炼身体，更是孩子感知自然的课堂。
            不要在意是否登顶，哪怕是在路边观察一只蚂蚁搬家，
            对孩子来说也是一次伟大的冒险。
        </p>
      </div>
    </div>
  );
};

export default Tips;
