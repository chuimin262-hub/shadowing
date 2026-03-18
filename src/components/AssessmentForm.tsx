import React from 'react';
import { UserData } from '../services/geminiService';
import { cn } from '../lib/utils';
import { Activity, Target, User, Ruler, Weight, ChevronRight, ChevronLeft, Camera } from 'lucide-react';

interface AssessmentFormProps {
  onSubmit: (data: UserData, image?: string) => void;
  isLoading: boolean;
}

export const AssessmentForm: React.FC<AssessmentFormProps> = ({ onSubmit, isLoading }) => {
  const [step, setStep] = React.useState(1);
  const [formData, setFormData] = React.useState<UserData>({
    age: 25,
    gender: 'male',
    height: 175,
    weight: 70,
    activityLevel: 'moderate',
    goals: [],
  });
  const [image, setImage] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' || name === 'height' || name === 'weight' ? Number(value) : value
    }));
  };

  const toggleGoal = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal) 
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData, image || undefined);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-black/5">
      <div className="bg-black p-8 text-white">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">身体评估问卷</h2>
          <span className="text-sm opacity-60">步骤 {step} / 3</span>
        </div>
        <div className="w-full bg-white/20 h-1 rounded-full">
          <div 
            className="bg-emerald-400 h-full rounded-full transition-all duration-500" 
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-8">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <User size={16} /> 性别
                </label>
                <select 
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                >
                  <option value="male">男</option>
                  <option value="female">女</option>
                  <option value="other">其他</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Activity size={16} /> 年龄
                </label>
                <input 
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Ruler size={16} /> 身高 (cm)
                </label>
                <input 
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleInputChange}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Weight size={16} /> 体重 (kg)
                </label>
                <input 
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleInputChange}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
            </div>

            <button 
              type="button" 
              onClick={nextStep}
              className="w-full bg-black text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all mt-8"
            >
              下一步 <ChevronRight size={20} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-4">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Activity size={16} /> 活动水平
              </label>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: 'sedentary', label: '久坐 (几乎不运动)', desc: '办公室工作，极少运动' },
                  { id: 'light', label: '轻度 (每周1-3天运动)', desc: '轻量运动或散步' },
                  { id: 'moderate', label: '中度 (每周3-5天运动)', desc: '规律的健身习惯' },
                  { id: 'active', label: '活跃 (每周6-7天运动)', desc: '高强度运动' },
                  { id: 'very_active', label: '极度活跃 (专业运动员)', desc: '每日高强度训练' },
                ].map((level) => (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, activityLevel: level.id }))}
                    className={cn(
                      "p-4 rounded-2xl border text-left transition-all",
                      formData.activityLevel === level.id 
                        ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500" 
                        : "border-gray-100 hover:border-gray-300"
                    )}
                  >
                    <div className="font-bold">{level.label}</div>
                    <div className="text-xs text-gray-500">{level.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button 
                type="button" 
                onClick={prevStep}
                className="flex-1 border border-gray-200 p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-all"
              >
                <ChevronLeft size={20} /> 返回
              </button>
              <button 
                type="button" 
                onClick={nextStep}
                className="flex-1 bg-black text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all"
              >
                下一步 <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-4">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Target size={16} /> 健身目标 (可多选)
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  '减脂', '增肌', '提高体能', '柔韧性训练', '健康维持', '力量提升'
                ].map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => toggleGoal(goal)}
                    className={cn(
                      "p-3 rounded-xl border transition-all text-sm font-medium",
                      formData.goals.includes(goal)
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-gray-100 hover:border-gray-300"
                    )}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Camera size={16} /> 体态分析 (可选)
              </label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-emerald-400 transition-all"
              >
                {image ? (
                  <img src={image} alt="Posture" className="w-32 h-32 object-cover rounded-xl" />
                ) : (
                  <>
                    <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-400">
                      <Camera size={24} />
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold">上传全身照</div>
                      <div className="text-xs text-gray-500">AI 将分析您的体态与重心</div>
                    </div>
                  </>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  className="hidden" 
                  accept="image/*"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button 
                type="button" 
                onClick={prevStep}
                className="flex-1 border border-gray-200 p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-all"
              >
                <ChevronLeft size={20} /> 返回
              </button>
              <button 
                type="submit" 
                disabled={isLoading}
                className="flex-1 bg-emerald-500 text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-600 transition-all disabled:opacity-50"
              >
                {isLoading ? "分析中..." : "开始评估"}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
