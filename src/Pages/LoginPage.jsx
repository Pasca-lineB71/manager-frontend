import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

const LoginPage = ({ auth }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Validation email
  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) return "L'email est requis";
    if (!emailRegex.test(value)) return "Veuillez entrer une adresse email valide";
    return '';
  };

  // Validation mot de passe
  const validatePassword = (value) => {
    if (!value) return 'Le mot de passe est requis';
    if (value.length < 6) return 'Le mot de passe doit contenir au moins 6 caractères';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Vérification locale
    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);

    if (emailValidation || passwordValidation) {
      setEmailError(emailValidation);
      setPasswordError(passwordValidation);
      return;
    }

    setLoading(true);
    setEmailError('');
    setPasswordError('');
    setServerError('');

    try {
      const result = await authService.login({ email, password });

      console.log('Login result:', result);

      if (result.success) {
        // Stockage des données utilisateur
        localStorage.setItem('token', result.data?.token || result.token);
        localStorage.setItem('user', JSON.stringify(result.data?.user || result.user));

        // Mise à jour du contexte auth si fourni
        if (auth?.login) {
          auth.login(result.data?.user || result.user);
        }

        navigate('/dashboard');
      } else {
        setServerError(result.message || result.error || 'Identifiants incorrects');
      }
    } catch (error) {
      console.error('Login error:', error);
      if (error.response?.status === 403) {
        setServerError("Email ou mot de passe incorrect");
      } else {
        setServerError("Erreur de connexion au serveur");
      }
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = email && !emailError && password && !passwordError;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl overflow-hidden w-full max-w-md">
        
        {/* Header */}
        <div className="bg-blue-600 p-6 text-center">
          <div className="flex items-center justify-center">
            <img 
              src="/images/logo.jpg" 
              alt="Logo Hôtel Manager" 
              className="h-16 w-16 mr-4 bg-white p-2 rounded-lg" 
            />
            <div className="text-white text-2xl font-bold">
              HÔTEL MANAGER
            </div>
          </div>
          <p className="text-blue-100 text-sm mt-2">Plateforme de gestion hôtelière</p>
        </div>

        {/* Formulaire */}
        <div className="p-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-8 text-center">
            Connectez-vous en tant qu'Admin
          </h2>
          
          {serverError && (
            <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-sm text-center">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <input
                type="email"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  emailError ? 'border-red-500' : 'border-gray-300'
                }`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setEmailError(validateEmail(email))}
                placeholder="Adresse e-mail"
              />
              {emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
            </div>
            
            <div className="mb-5">
              <input
                type="password"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  passwordError ? 'border-red-500' : 'border-gray-300'
                }`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setPasswordError(validatePassword(password))}
                placeholder="Mot de passe"
              />
              {passwordError && <p className="text-red-500 text-xs mt-1">{passwordError}</p>}
            </div>
            
            <div className="mb-6 flex items-center">
              <input
                type="checkbox"
                id="rememberMe"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
                Gardez-moi connecté
              </label>
            </div>
            
            <button
              type="submit"
              className={`w-full py-3 rounded-lg transition duration-200 font-medium ${
                isFormValid && !loading
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-gray-400 text-gray-200 cursor-not-allowed'
              }`}
              disabled={!isFormValid || loading}
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="bg-blue-700 p-6 text-center">
          <div className="space-y-4">
            <Link 
              to="/forgot-password" 
              className="bg-blue-500 hover:bg-blue-400 text-white font-medium py-2 px-4 rounded-lg transition duration-200 inline-block w-full"
            >
              🔓 Mot de passe oublié?
            </Link>
            
            <div className="flex items-center justify-center space-x-2">
              <span className="text-blue-100 text-sm">Pas de compte?</span>
              <Link 
                to="/register" 
                className="bg-white hover:bg-blue-100 text-blue-600 font-medium py-2 px-4 rounded-lg transition duration-200 border border-blue-300"
              >
                S'inscrire
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
