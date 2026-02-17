import { useState } from 'react';
import DatasetSection from './components/DatasetSection';
import ModelTraining from './components/ModelTraining';
import Results from './components/Results';
import ConceptsGuide from './components/ConceptsGuide';
import { BarChart3, GraduationCap, TrendingUp, BookOpen } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<'dataset' | 'training' | 'results' | 'concepts'>('dataset');
  const [modelData, setModelData] = useState<any>(null);

  const tabs = [
    { id: 'dataset' as const, label: 'Dataset', icon: BarChart3 },
    { id: 'training' as const, label: 'Model Training', icon: TrendingUp },
    { id: 'results' as const, label: 'Results', icon: GraduationCap },
    { id: 'concepts' as const, label: 'Learn Concepts', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            House Price Prediction
          </h1>
          <p className="mt-2 text-gray-600">
            Learn Linear Regression through Interactive Visualization
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon size={18} />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'dataset' && <DatasetSection />}
            {activeTab === 'training' && (
              <ModelTraining onModelTrained={setModelData} />
            )}
            {activeTab === 'results' && <Results modelData={modelData} />}
            {activeTab === 'concepts' && <ConceptsGuide />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
