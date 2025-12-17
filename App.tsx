import React, { useState, useEffect, useMemo } from 'react';
import { InputSlider } from './components/InputSlider';
import { RadarViz } from './components/RadarChart';
import { Product, UserPreference } from './types';
import { generateProducts, getRecommendations } from './services/skincareService';
import { Sparkles, ArrowRight, RefreshCw, Beaker, Activity, Droplets } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [view, setView] = useState<'home' | 'form' | 'results'>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [preferences, setPreferences] = useState<UserPreference>({
    ph: 7, // Default to Neutral
    chemical: 5,
    irritation: 2,
    moisture: 5
  });
  const [recommendations, setRecommendations] = useState<Product[]>([]);

  // Initialize Data
  useEffect(() => {
    const data = generateProducts();
    setProducts(data);
  }, []);

  // Handlers
  const handleCalculate = () => {
    const results = getRecommendations(preferences, products);
    setRecommendations(results);
    setView('results');
    window.scrollTo(0, 0);
  };

  const handleReset = () => {
    setView('home');
    setPreferences({ ph: 7, chemical: 5, irritation: 2, moisture: 5 });
  };

  // Render Views
  const renderHome = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 p-6 text-center">
      <div className="bg-white p-4 rounded-full shadow-lg mb-8 animate-bounce">
        <Sparkles className="w-12 h-12 text-teal-500" />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 tracking-tight">
        DermaMatch <span className="text-teal-500">AI</span>
      </h1>
      <p className="text-slate-600 text-lg max-w-xl mb-10 leading-relaxed">
        코사인 유사도(Cosine Similarity) 알고리즘을 활용하여 
        당신의 피부 타입과 완벽하게 일치하는 스킨케어 제품을 찾아드립니다.
        <br/><br/>
        <span className="text-sm text-slate-400">데이터베이스: 200개 제품 | 분석 기준: pH, 성분, 자극도, 보습력</span>
      </p>
      <button 
        onClick={() => setView('form')}
        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-teal-600 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-600 hover:bg-teal-700 shadow-xl"
      >
        분석 시작하기
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );

  const renderForm = () => (
    <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-slate-800">선호도 입력</h2>
          <p className="text-slate-500 mt-2">당신이 원하는 화장품의 특성을 설정해주세요.</p>
        </div>

        <InputSlider 
          label="pH 밸런스" 
          description="1: 강산성, 7: 중성, 14: 강알칼리성"
          minLabel="Acidic"
          maxLabel="Alkaline"
          min={1}
          max={14}
          value={preferences.ph}
          onChange={(val) => setPreferences(prev => ({ ...prev, ph: val }))}
        />
        
        <InputSlider 
          label="주요 화학 성분 강도" 
          description="0: 순수 자연유래/무첨가, 10: 고농축 기능성(레티놀/AHA 등)"
          minLabel="Mild"
          maxLabel="Potent"
          value={preferences.chemical}
          onChange={(val) => setPreferences(prev => ({ ...prev, chemical: val }))}
        />

        <InputSlider 
          label="자극도 허용 범위" 
          description="0: 저자극/민감성 전용, 10: 강한 효능을 위한 자극 허용"
          minLabel="Gentle"
          maxLabel="Strong"
          value={preferences.irritation}
          onChange={(val) => setPreferences(prev => ({ ...prev, irritation: val }))}
        />

        <InputSlider 
          label="보습력" 
          description="0: 산뜻함/매트, 10: 강력한 보습/리치함"
          minLabel="Light"
          maxLabel="Rich"
          value={preferences.moisture}
          onChange={(val) => setPreferences(prev => ({ ...prev, moisture: val }))}
        />

        <div className="sticky bottom-6 mt-12">
          <button 
            onClick={handleCalculate}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-xl shadow-lg transition-colors flex items-center justify-center text-lg"
          >
            <Sparkles className="mr-2" />
            AI 추천 결과 보기
          </button>
        </div>
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">추천 결과</h2>
            <p className="text-slate-500 mt-1">
              입력하신 벡터와 코사인 유사도가 가장 높은 상위 20개 제품입니다.
            </p>
          </div>
          <button 
            onClick={handleReset}
            className="px-6 py-2 bg-white border border-slate-200 text-slate-600 rounded-full hover:bg-slate-50 shadow-sm flex items-center transition-colors"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            다시 하기
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recommendations.map((product, idx) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col">
              <div className="relative h-48 overflow-hidden bg-slate-100 group">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback to a safe default skincare image if the specific one fails
                    e.currentTarget.src = "https://images.unsplash.com/photo-1556228552-523de5029107?auto=format&fit=crop&w=500&q=80";
                  }}
                />
                <div className="absolute top-3 right-3 bg-teal-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                  {((product.score || 0) * 100).toFixed(1)}% 일치
                </div>
                <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md text-white text-xs font-medium px-2 py-1 rounded-md">
                   #{idx + 1}위
                </div>
              </div>
              
              <div className="p-5 flex-1 flex flex-col">
                <div className="text-xs font-bold text-teal-600 uppercase tracking-wider mb-1">
                  {product.brand}
                </div>
                <h3 className="font-bold text-slate-800 text-lg leading-tight mb-2 truncate">
                  {product.name}
                </h3>
                <p className="text-sm text-slate-500 mb-4 line-clamp-2 flex-grow">
                  {product.description}
                </p>

                {/* Radar Chart for Visualization */}
                <div className="mb-4 bg-slate-50 rounded-lg p-2">
                   <RadarViz productTraits={product.traits} userTraits={preferences} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-lg mb-4">
                  <div className="flex items-center"><Beaker className="w-3 h-3 mr-1 text-purple-500" /> pH: {product.traits.ph}</div>
                  <div className="flex items-center"><Activity className="w-3 h-3 mr-1 text-red-500" /> Chem: {product.traits.chemical}</div>
                  <div className="flex items-center"><Sparkles className="w-3 h-3 mr-1 text-orange-500" /> Irrit: {product.traits.irritation}</div>
                  <div className="flex items-center"><Droplets className="w-3 h-3 mr-1 text-blue-500" /> Moist: {product.traits.moisture}</div>
                </div>

                <div className="flex justify-between items-center border-t pt-3 mt-auto">
                  <span className="font-bold text-slate-900">
                    ₩{product.price.toLocaleString()}
                  </span>
                  <button className="text-xs bg-slate-900 text-white px-3 py-2 rounded-md hover:bg-slate-700 transition-colors">
                    상세보기
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="font-sans antialiased text-slate-900">
      {view === 'home' && renderHome()}
      {view === 'form' && renderForm()}
      {view === 'results' && renderResults()}
    </div>
  );
};

export default App;