import React from 'react';
import { AssessmentResult } from '../services/geminiService';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Activity, Apple, Dumbbell, Heart, Info, RefreshCw, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface ResultsDashboardProps {
  result: AssessmentResult;
  onReset: () => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result, onReset }) => {
  const bmiData = [
    { name: 'BMI', value: result.bmi },
    { name: 'Remaining', value: Math.max(0, 40 - result.bmi) }
  ];

  const COLORS = ['#10b981', '#f3f4f6'];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">您的评估报告</h1>
          <p className="text-gray-500 mt-2">基于 AI 的深度身体素质分析</p>
        </div>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-sm font-bold bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-all"
        >
          <RefreshCw size={16} /> 重新评估
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Health Score Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm flex flex-col items-center justify-center text-center"
        >
          <div className="relative w-40 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[{ value: result.healthScore }, { value: 100 - result.healthScore }]}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  startAngle={90}
                  endAngle={450}
                >
                  <Cell fill="#10b981" />
                  <Cell fill="#f3f4f6" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold">{result.healthScore}</span>
              <span className="text-xs text-gray-400 font-medium">健康评分</span>
            </div>
          </div>
          <div className="mt-6">
            <h3 className="text-lg font-bold">状态良好</h3>
            <p className="text-sm text-gray-500 mt-1">您的身体各项指标处于理想范围</p>
          </div>
        </motion.div>

        {/* BMI Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
              <Activity size={24} />
            </div>
            <span className="bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full">
              {result.bmiCategory}
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-500">BMI 指数</h3>
          <div className="text-4xl font-bold mt-1">{result.bmi.toFixed(1)}</div>
          <div className="mt-8 space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span>偏瘦</span>
              <span>正常</span>
              <span>超重</span>
              <span>肥胖</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full relative overflow-hidden">
              <div 
                className="absolute top-0 bottom-0 bg-blue-500 transition-all duration-1000"
                style={{ width: `${(result.bmi / 40) * 100}%` }}
              />
            </div>
          </div>
        </motion.div>

        {/* Calories Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm"
        >
          <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 mb-6">
            <Zap size={24} />
          </div>
          <h3 className="text-sm font-medium text-gray-500">每日建议摄入</h3>
          <div className="text-4xl font-bold mt-1">{result.dailyCalorieNeeds} <span className="text-lg font-medium">kcal</span></div>
          <p className="text-sm text-gray-500 mt-4 leading-relaxed">
            这是维持当前体重所需的能量。若要减脂，建议每日摄入减少 300-500 kcal。
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Analysis Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
              <Heart size={20} />
            </div>
            <h2 className="text-xl font-bold">深度分析</h2>
          </div>
          <div className="prose prose-sm text-gray-600 leading-relaxed">
            {result.analysis}
          </div>
          {result.postureAnalysis && (
            <div className="mt-6 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <h4 className="text-sm font-bold flex items-center gap-2 mb-2">
                <Info size={14} /> 体态分析建议
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed">{result.postureAnalysis}</p>
            </div>
          )}
        </motion.div>

        {/* Recommendations Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="bg-black text-white p-8 rounded-3xl shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <Dumbbell size={24} className="text-emerald-400" />
              <h2 className="text-xl font-bold">运动建议</h2>
            </div>
            <ul className="space-y-3">
              {result.recommendations.exercise.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm opacity-90">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Apple size={24} className="text-orange-500" />
              <h2 className="text-xl font-bold">营养与生活方式</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">膳食建议</h4>
                <ul className="space-y-2">
                  {result.recommendations.nutrition.map((item, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-orange-500">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">生活习惯</h4>
                <ul className="space-y-2">
                  {result.recommendations.lifestyle.map((item, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-blue-500">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
