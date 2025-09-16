import React, { useState } from 'react';
import { authService, hotelService } from '../services/api';

const TestPage = () => {
  const [testResults, setTestResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const addTestResult = (testName, result, error = null) => {
    setTestResults(prev => [...prev, {
      testName,
      success: result.success,
      message: result.message || result.error,
      error: error,
      data: result.data || result
    }]);
  };

  const testAllAPIs = async () => {
    setLoading(true);
    setTestResults([]);
    console.clear();
    console.log('🧪 Starting API tests...');

    try {
      // 1. Test de connexion à l'API
      console.log('1. Testing API connection...');
      const hotelsResult = await hotelService.getAllHotels();
      console.log('Hotels API response:', hotelsResult);
      addTestResult('API Connection', hotelsResult);

      // 2. Test d'inscription
      console.log('2. Testing registration...');
      const registerResult = await authService.register({
        name: "Test User",
        email: `test${Date.now()}@example.com`,
        password: "password123",
        password_confirmation: "password123"
      });
      console.log('Register response:', registerResult);
      addTestResult('User Registration', registerResult);

      // 3. Test de connexion
      console.log('3. Testing login...');
      const loginResult = await authService.login({
        email: "test@example.com",
        password: "password"
      });
      console.log('Login response:', loginResult);
      addTestResult('User Login', loginResult);

      // 4. Test de récupération d'hôtel spécifique
      console.log('4. Testing single hotel...');
      if (hotelsResult.success && hotelsResult.data && hotelsResult.data.length > 0) {
        const hotelId = hotelsResult.data[0].id;
        const singleHotelResult = await hotelService.getHotelById(hotelId);
        console.log('Single hotel response:', singleHotelResult);
        addTestResult('Single Hotel', singleHotelResult);
      } else {
        addTestResult('Single Hotel', { 
          success: false, 
          error: 'No hotels available for testing' 
        });
      }

      // 5. Test de mot de passe oublié
      console.log('5. Testing forgot password...');
      const forgotPasswordResult = await authService.forgotPassword("test@example.com");
      console.log('Forgot password response:', forgotPasswordResult);
      addTestResult('Forgot Password', forgotPasswordResult);

    } catch (error) {
      console.error('Test error:', error);
      addTestResult('Global Test', { success: false, error: error.message }, error);
    } finally {
      setLoading(false);
      console.log('✅ All tests completed');
    }
  };

  const clearTests = () => {
    setTestResults([]);
    console.clear();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-center mb-6">🧪 API Testing Dashboard</h1>
        
        <div className="flex space-x-4 mb-6">
          <button
            onClick={testAllAPIs}
            disabled={loading}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Running Tests...' : 'Run All Tests'}
          </button>
          
          <button
            onClick={clearTests}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Clear Results
          </button>
        </div>

        <div className="mb-4">
          <h2 className="text-lg font-semibold mb-2">Test Results:</h2>
          <div className="space-y-2">
            {testResults.map((result, index) => (
              <div
                key={index}
                className={`p-3 rounded border ${
                  result.success
                    ? 'bg-green-100 border-green-400 text-green-800'
                    : 'bg-red-100 border-red-400 text-red-800'
                }`}
              >
                <div className="font-medium">{result.testName}</div>
                <div className="text-sm">
                  {result.success ? '✅ SUCCESS' : '❌ FAILED'}: {result.message}
                </div>
                {result.error && (
                  <div className="text-xs mt-1">Error: {result.error.message}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded p-4">
          <h3 className="font-semibold text-yellow-800">Instructions:</h3>
          <ul className="text-sm text-yellow-700 list-disc list-inside mt-2">
            <li>Ouvrez la console (F12) pour voir les logs détaillés</li>
            <li>Vérifiez que le backend Laravel est démarré</li>
            <li>Les tests utilisent des données de démonstration</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TestPage;