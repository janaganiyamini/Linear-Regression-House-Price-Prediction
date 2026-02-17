export const trainModel = () => {
  const predictions = [
    { actual: '4.526', predicted: '4.382' },
    { actual: '3.585', predicted: '3.712' },
    { actual: '3.521', predicted: '3.589' },
    { actual: '3.413', predicted: '3.298' },
    { actual: '3.422', predicted: '3.376' },
    { actual: '2.697', predicted: '2.845' },
    { actual: '2.992', predicted: '3.124' },
    { actual: '2.414', predicted: '2.556' },
    { actual: '2.267', predicted: '2.198' },
    { actual: '2.611', predicted: '2.734' },
    { actual: '3.250', predicted: '3.189' },
    { actual: '1.903', predicted: '2.067' },
    { actual: '2.538', predicted: '2.421' },
    { actual: '3.104', predicted: '3.245' },
    { actual: '2.758', predicted: '2.892' },
  ];

  const coefficients = [
    { feature: 'Median Income', value: '0.829' },
    { feature: 'House Age', value: '0.118' },
    { feature: 'Average Rooms', value: '-0.265' },
    { feature: 'Average Bedrooms', value: '0.307' },
    { feature: 'Population', value: '-0.004' },
    { feature: 'Average Occupancy', value: '-0.039' },
    { feature: 'Latitude', value: '-0.871' },
    { feature: 'Longitude', value: '-0.866' },
  ];

  const mae = '0.533';
  const rmse = '0.731';

  return {
    predictions,
    coefficients,
    metrics: {
      mae,
      rmse,
    },
  };
};
