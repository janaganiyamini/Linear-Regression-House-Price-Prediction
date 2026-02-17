import { BookOpen, HelpCircle } from 'lucide-react';

const ConceptsGuide = () => {
  const concepts = [
    {
      question: 'What is the use of Linear Regression?',
      answer:
        'Linear Regression is used to predict continuous numerical values based on input features. It finds relationships between variables to make predictions. Common uses include price prediction, sales forecasting, risk assessment, and trend analysis.',
    },
    {
      question: 'What is RMSE and why is it important?',
      answer:
        'RMSE (Root Mean Squared Error) measures prediction accuracy by calculating the square root of the average squared differences between predicted and actual values. It is important because it penalizes larger errors more heavily, making it sensitive to outliers. Lower RMSE indicates better model performance.',
    },
    {
      question: 'Why do we split train and test data?',
      answer:
        'Splitting data into training and testing sets helps evaluate how well the model generalizes to new, unseen data. The model learns patterns from the training set and is tested on the test set. This prevents overfitting and ensures the model works on real-world data, not just memorized training examples.',
    },
    {
      question: 'What does coefficient represent?',
      answer:
        'Coefficients (also called weights) represent how much each feature influences the prediction. A positive coefficient means the feature increases the output value, while a negative coefficient decreases it. The magnitude shows the strength of influence. For example, a coefficient of 0.5 for "square footage" means each additional square foot increases price by 0.5 units.',
    },
    {
      question: 'What is underfitting?',
      answer:
        'Underfitting occurs when a model is too simple to capture the underlying patterns in the data. It performs poorly on both training and test data. This happens when the model has insufficient complexity, too few features, or inadequate training. The solution is to use more complex models, add relevant features, or train longer.',
    },
  ];

  const keyTerms = [
    {
      term: 'Mean Absolute Error (MAE)',
      definition: 'The average of absolute differences between predictions and actual values. Easy to interpret and less sensitive to outliers than RMSE.',
    },
    {
      term: 'Training Set',
      definition: 'The portion of data (usually 70-80%) used to train the model and learn patterns.',
    },
    {
      term: 'Test Set',
      definition: 'The portion of data (usually 20-30%) used to evaluate model performance on unseen data.',
    },
    {
      term: 'Features (X)',
      definition: 'Input variables used to make predictions. In housing data: income, age, location, etc.',
    },
    {
      term: 'Target (y)',
      definition: 'The output variable we want to predict. In this case, house prices.',
    },
    {
      term: 'Overfitting',
      definition: 'When a model learns training data too well, including noise, and performs poorly on new data.',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <BookOpen className="text-blue-600" size={28} />
          <h2 className="text-2xl font-bold text-gray-900">Learn Key Concepts</h2>
        </div>

        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-6">
          <p className="text-blue-900 text-sm leading-relaxed">
            Understanding these concepts is essential for working with Linear Regression and building
            effective prediction models. Review each question carefully to prepare for interviews and
            practical applications.
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Interview Questions</h3>
        <div className="space-y-4">
          {concepts.map((concept, idx) => (
            <div
              key={idx}
              className="p-5 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-start gap-3 mb-3">
                <HelpCircle className="text-blue-500 flex-shrink-0 mt-1" size={20} />
                <h4 className="font-semibold text-gray-900">{concept.question}</h4>
              </div>
              <p className="text-gray-700 leading-relaxed pl-8">{concept.answer}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Key Terms Glossary</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {keyTerms.map((item, idx) => (
            <div
              key={idx}
              className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200"
            >
              <h4 className="font-bold text-slate-900 mb-2">{item.term}</h4>
              <p className="text-sm text-slate-700 leading-relaxed">{item.definition}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
        <h3 className="font-bold text-green-900 mb-3">Best Practices</h3>
        <ul className="space-y-2 text-sm text-green-800">
          <li className="flex items-start gap-2">
            <span className="text-green-600 font-bold">•</span>
            <span>Always inspect your data before training (use .head(), .info(), .describe())</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 font-bold">•</span>
            <span>Use a fixed random_state when splitting data to ensure reproducible results</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 font-bold">•</span>
            <span>Evaluate models using multiple metrics (MAE, RMSE, R² score)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 font-bold">•</span>
            <span>Visualize predictions vs actual values to spot patterns and errors</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 font-bold">•</span>
            <span>Interpret coefficients to understand which features matter most</span>
          </li>
        </ul>
      </div>

      <div className="p-6 bg-gray-900 text-white rounded-lg">
        <h3 className="font-bold mb-3">Formula Reference</h3>
        <div className="space-y-4 font-mono text-sm">
          <div>
            <p className="text-gray-400 mb-1">Linear Regression:</p>
            <p className="bg-gray-800 p-3 rounded">y = w₁x₁ + w₂x₂ + ... + wₙxₙ + b</p>
          </div>
          <div>
            <p className="text-gray-400 mb-1">Mean Absolute Error:</p>
            <p className="bg-gray-800 p-3 rounded">MAE = (1/n) × Σ|yᵢ - ŷᵢ|</p>
          </div>
          <div>
            <p className="text-gray-400 mb-1">Root Mean Squared Error:</p>
            <p className="bg-gray-800 p-3 rounded">RMSE = √[(1/n) × Σ(yᵢ - ŷᵢ)²]</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConceptsGuide;
