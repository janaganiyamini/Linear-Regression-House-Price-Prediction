import { useState } from 'react';
import { Play, CheckCircle, Loader } from 'lucide-react';
import { trainModel } from '../utils/linearRegression';

interface ModelTrainingProps {
  onModelTrained: (data: any) => void;
}

const ModelTraining = ({ onModelTrained }: ModelTrainingProps) => {
  const [isTraining, setIsTraining] = useState(false);
  const [trained, setTrained] = useState(false);

  const handleTrain = async () => {
    setIsTraining(true);

    setTimeout(() => {
      const results = trainModel();
      onModelTrained(results);
      setIsTraining(false);
      setTrained(true);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="text-center py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Train Linear Regression Model</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Click the button below to train a Linear Regression model on the California Housing dataset.
          The model will learn the relationship between features and house prices.
        </p>

        <button
          onClick={handleTrain}
          disabled={isTraining}
          className={`inline-flex items-center gap-3 px-8 py-4 rounded-lg font-semibold text-lg transition-all ${
            isTraining
              ? 'bg-gray-300 cursor-not-allowed'
              : trained
              ? 'bg-green-500 hover:bg-green-600 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl'
          }`}
        >
          {isTraining ? (
            <>
              <Loader className="animate-spin" size={24} />
              Training Model...
            </>
          ) : trained ? (
            <>
              <CheckCircle size={24} />
              Model Trained Successfully
            </>
          ) : (
            <>
              <Play size={24} />
              Start Training
            </>
          )}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Training Process</h3>
          <ol className="space-y-3 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">1</span>
              <span>Load California housing dataset with 20,640 samples</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">2</span>
              <span>Split data into 80% training and 20% testing sets</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">3</span>
              <span>Train Linear Regression model using training data</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">4</span>
              <span>Make predictions on test data</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">5</span>
              <span>Calculate evaluation metrics (MAE, RMSE)</span>
            </li>
          </ol>
        </div>

        <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-3">What is Linear Regression?</h3>
          <p className="text-sm text-blue-800 leading-relaxed">
            Linear Regression is a statistical method that models the relationship between input features
            (like house size, location) and a target variable (price). It finds the best-fitting straight
            line through the data points to make predictions.
          </p>
          <div className="mt-4 p-3 bg-white rounded border border-blue-200">
            <p className="text-xs font-mono text-gray-700">
              y = w₁x₁ + w₂x₂ + ... + wₙxₙ + b
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Where y is the predicted price, x are features, w are weights, and b is the bias
            </p>
          </div>
        </div>
      </div>

      {trained && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
          <p className="text-green-800 font-medium">
            Model training complete! Go to the "Results" tab to view predictions and metrics.
          </p>
        </div>
      )}
    </div>
  );
};

export default ModelTraining;
