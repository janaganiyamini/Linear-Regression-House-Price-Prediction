import { AlertCircle, TrendingUp, Target } from 'lucide-react';

interface ResultsProps {
  modelData: any;
}

const Results = ({ modelData }: ResultsProps) => {
  if (!modelData) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="mx-auto text-gray-400 mb-4" size={48} />
        <h3 className="text-lg font-semibold text-gray-700 mb-2">No Model Trained Yet</h3>
        <p className="text-gray-500">
          Please go to the "Model Training" tab and train a model first.
        </p>
      </div>
    );
  }

  const { metrics, predictions, coefficients } = modelData;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Model Evaluation Results</h2>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
            <div className="flex items-center gap-3 mb-2">
              <Target className="text-blue-600" size={24} />
              <h3 className="font-semibold text-blue-900">Mean Absolute Error (MAE)</h3>
            </div>
            <p className="text-3xl font-bold text-blue-900">{metrics.mae}</p>
            <p className="text-sm text-blue-700 mt-2">
              On average, predictions are off by ${(parseFloat(metrics.mae) * 100000).toFixed(0)}
            </p>
          </div>

          <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="text-green-600" size={24} />
              <h3 className="font-semibold text-green-900">Root Mean Squared Error (RMSE)</h3>
            </div>
            <p className="text-3xl font-bold text-green-900">{metrics.rmse}</p>
            <p className="text-sm text-green-700 mt-2">
              Penalizes larger errors more heavily than MAE
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Predictions vs Actual Values</h3>
        <div className="overflow-x-auto border border-gray-200 rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sample</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actual Price</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Predicted Price</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Difference</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {predictions.slice(0, 10).map((pred: any, idx: number) => {
                const diff = Math.abs(pred.actual - pred.predicted);
                return (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">#{idx + 1}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900">${pred.actual}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-blue-600">${pred.predicted}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">${diff}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Showing 10 of {predictions.length} predictions. Prices in hundreds of thousands.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Feature Importance (Coefficients)</h3>
        <div className="space-y-3">
          {coefficients.map((coef: any) => {
            const absValue = Math.abs(coef.value);
            const maxAbs = Math.max(...coefficients.map((c: any) => Math.abs(c.value)));
            const percentage = (absValue / maxAbs) * 100;

            return (
              <div key={coef.feature} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-900">{coef.feature}</span>
                  <span className="text-sm font-mono text-gray-600">{coef.value}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      coef.value > 0 ? 'bg-blue-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-700">
            <strong>Interpretation:</strong> Positive coefficients increase the price, while negative
            coefficients decrease it. Larger absolute values indicate more influence on the prediction.
          </p>
        </div>
      </div>

      <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200">
        <h3 className="font-bold text-slate-900 mb-3">Visualization Concept</h3>
        <div className="bg-white p-8 rounded-lg border-2 border-dashed border-slate-300">
          <div className="relative w-full h-64">
            <div className="absolute bottom-0 left-0 w-full h-px bg-gray-400" />
            <div className="absolute bottom-0 left-0 h-full w-px bg-gray-400" />

            <div className="absolute bottom-4 left-12 w-2 h-2 bg-blue-500 rounded-full" />
            <div className="absolute bottom-20 left-24 w-2 h-2 bg-blue-500 rounded-full" />
            <div className="absolute bottom-32 left-36 w-2 h-2 bg-blue-500 rounded-full" />
            <div className="absolute bottom-40 left-48 w-2 h-2 bg-blue-500 rounded-full" />
            <div className="absolute bottom-44 left-60 w-2 h-2 bg-blue-500 rounded-full" />
            <div className="absolute bottom-48 right-32 w-2 h-2 bg-blue-500 rounded-full" />

            <svg className="absolute inset-0 w-full h-full">
              <line x1="5%" y1="90%" x2="95%" y2="10%" stroke="#ef4444" strokeWidth="2" />
            </svg>

            <div className="absolute bottom-2 right-4 text-xs text-gray-500">Actual Values →</div>
            <div className="absolute top-4 left-2 text-xs text-gray-500 -rotate-90 origin-left">Predictions →</div>
          </div>
          <p className="text-center text-sm text-gray-600 mt-4">
            Scatter Plot: Predicted vs Actual Prices (Red line = perfect predictions)
          </p>
        </div>
      </div>
    </div>
  );
};

export default Results;
