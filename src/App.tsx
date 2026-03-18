import React from 'react';
import { UserData, AssessmentResult, getAIAssessment } from './services/geminiService';
import { AssessmentForm } from './components/AssessmentForm';
import { ResultsDashboard } from './components/ResultsDashboard';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, ShieldCheck, Sparkles } from 'lucide-react';

export default function App() {
  const [result, setResult] = React.useState<AssessmentResult | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleAssessment = async (data: UserData, image?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const aiResult = await getAIAssessment(data, image);
      setResult(aiResult);
    } catch (err) {
      console.error(err);
      setError("评估过程中出现错误，请稍后重试。");
    } finally {
      setIsLoading(false);
    }
  };

  const resetAssessment = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 font-sans selection:bg-emerald-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-white">
              <Activity size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">FitAssess AI</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-black transition-colors">功能</a>
            <a href="#" className="hover:text-black transition-colors">关于</a>
            <a href="#" className="hover:text-black transition-colors">隐私</a>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-bold">
            <ShieldCheck size={14} /> AI 隐私保护已开启
          </div>
        </div>
      </nav>

      <main className="px-6 py-12 md:py-20">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div 
              key="form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="space-y-12"
            >
              <div className="text-center max-w-2xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase">
                  <Sparkles size={14} className="text-emerald-400" /> 智能健康助手
                </div>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tighter leading-[1.1]">
                  重新定义您的 <br />
                  <span className="text-emerald-500">身体健康评估</span>
                </h1>
                <p className="text-lg text-gray-500 leading-relaxed">
                  通过 AI 深度分析您的身体各项指标，为您量身定制科学的运动与营养方案。
                </p>
              </div>

              <AssessmentForm onSubmit={handleAssessment} isLoading={isLoading} />
              
              {error && (
                <div className="max-w-md mx-auto p-4 bg-red-50 text-red-600 rounded-2xl text-center text-sm font-medium border border-red-100">
                  {error}
                </div>
              )}

              <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-black/5">
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold">100%</div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">隐私保护</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold">GPT-4o</div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">核心引擎</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">即时反馈</div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ResultsDashboard result={result} onReset={resetAssessment} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-black/5 py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
              <Activity size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight">FitAssess AI</span>
          </div>
          <div className="text-sm text-gray-400">
            © 2026 FitAssess AI. 仅供参考，不作为医疗诊断建议。
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-black transition-colors"><Activity size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-black transition-colors"><ShieldCheck size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
