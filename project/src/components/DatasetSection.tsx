import { Database, Info } from 'lucide-react';

const DatasetSection = () => {
  const features = [
    { name: 'MedInc', description: 'Median income in block group', example: '3.5' },
    { name: 'HouseAge', description: 'Median house age in block group', example: '25.0' },
    { name: 'AveRooms', description: 'Average number of rooms per household', example: '5.2' },
    { name: 'AveBedrms', description: 'Average number of bedrooms per household', example: '1.1' },
    { name: 'Population', description: 'Block group population', example: '1500' },
    { name: 'AveOccup', description: 'Average number of household members', example: '3.0' },
    { name: 'Latitude', description: 'Block group latitude', example: '37.88' },
    { name: 'Longitude', description: 'Block group longitude', example: '-122.23' },
  ];

  const sampleData = [
    { medInc: 8.32, houseAge: 41, aveRooms: 6.98, aveBedrms: 1.02, population: 322, aveOccup: 2.55, latitude: 37.88, longitude: -122.23, price: 4.526 },
    { medInc: 8.30, houseAge: 21, aveRooms: 6.24, aveBedrms: 0.97, population: 2401, aveOccup: 2.11, latitude: 37.86, longitude: -122.22, price: 3.585 },
    { medInc: 7.26, houseAge: 52, aveRooms: 8.29, aveBedrms: 1.07, population: 496, aveOccup: 2.80, latitude: 37.85, longitude: -122.24, price: 3.521 },
    { medInc: 5.64, houseAge: 52, aveRooms: 5.82, aveBedrms: 1.07, population: 558, aveOccup: 2.55, latitude: 37.85, longitude: -122.25, price: 3.413 },
    { medInc: 3.85, houseAge: 52, aveRooms: 6.28, aveBedrms: 1.08, population: 565, aveOccup: 2.18, latitude: 37.85, longitude: -122.25, price: 3.422 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <Info className="text-blue-600 mt-1 flex-shrink-0" size={20} />
        <div>
          <h3 className="font-semibold text-blue-900 mb-1">California Housing Dataset</h3>
          <p className="text-sm text-blue-800">
            This dataset contains information about housing in California from the 1990 census.
            It includes 20,640 samples with 8 features used to predict median house values.
          </p>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <Database className="text-gray-700" size={24} />
          <h2 className="text-xl font-bold text-gray-900">Dataset Features</h2>
        </div>

        <div className="grid gap-3">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">{feature.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{feature.description}</p>
                </div>
                <span className="text-xs font-mono bg-white px-2 py-1 rounded border border-gray-200">
                  {feature.example}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Sample Data Preview</h2>
        <div className="overflow-x-auto border border-gray-200 rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">MedInc</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">HouseAge</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">AveRooms</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">AveBedrms</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Population</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">AveOccup</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Latitude</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Longitude</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase bg-blue-50">Price</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sampleData.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-900">{row.medInc}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{row.houseAge}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{row.aveRooms}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{row.aveBedrms}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{row.population}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{row.aveOccup}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{row.latitude}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{row.longitude}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-blue-600 bg-blue-50">${row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Showing 5 of 20,640 samples. Price is in hundreds of thousands of dollars.
        </p>
      </div>
    </div>
  );
};

export default DatasetSection;
