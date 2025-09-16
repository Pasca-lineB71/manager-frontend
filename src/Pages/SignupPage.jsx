import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

const SignupPage = () => {
  const navigate = useNavigate();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      return 'L\'email est requis';
    }
    if (!emailRegex.test(email)) {
      return 'Veuillez entrer une adresse email valide';
    }
    return '';
  };

  const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < minLength) {
      return 'Le mot de passe doit contenir au moins 8 caractères';
    }
    if (!hasUpperCase) {
      return 'Le mot de passe doit contenir au moins une majuscule';
    }
    if (!hasLowerCase) {
      return 'Le mot de passe doit contenir au moins une minuscule';
    }
    if (!hasNumbers) {
      return 'Le mot de passe doit contenir au moins un chiffre';
    }
    if (!hasSpecialChar) {
      return 'Le mot de passe doit contenir au moins un caractère spécial (!@#$%^&*, etc.)';
    }
    return '';
  };

  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    
    if (newEmail) {
      setEmailError(validateEmail(newEmail));
    } else {
      setEmailError('');
    }
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    
    if (newPassword) {
      setPasswordError(validatePassword(newPassword));
    } else {
      setPasswordError('');
    }

    // Valider aussi la confirmation si elle existe
    if (confirmPassword && newPassword !== confirmPassword) {
      setConfirmPasswordError('Les mots de passe ne correspondent pas');
    } else {
      setConfirmPasswordError('');
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const newConfirmPassword = e.target.value;
    setConfirmPassword(newConfirmPassword);
    
    if (newConfirmPassword && password !== newConfirmPassword) {
      setConfirmPasswordError('Les mots de passe ne correspondent pas');
    } else {
      setConfirmPasswordError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Valider l'email
    const emailValidationError = validateEmail(email);
    if (emailValidationError) {
      setEmailError(emailValidationError);
      return;
    }

    // Valider le mot de passe
    const passwordValidationError = validatePassword(password);
    if (passwordValidationError) {
      setPasswordError(passwordValidationError);
      return;
    }

    // Valider la confirmation
    if (password !== confirmPassword) {
      setConfirmPasswordError('Les mots de passe ne correspondent pas');
      return;
    }

    if (!acceptTerms) {
      setError('Veuillez accepter les termes et conditions');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await authService.register({
        name: name,
        email: email,
        password: password,
        password_confirmation: confirmPassword
      });

      console.log('Register result:', result);

      if (result.success) {
        // Inscription réussie, redirigez vers login
        navigate('/login', { 
          state: { message: 'Inscription réussie! Vous pouvez vous connecter.' }
        });
      } else {
        setError(result.message || result.error || 'Erreur d\'inscription');
      }
    } catch (error) {
      setError('Erreur de connexion au serveur');
      console.error('Register error:', error);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = !emailError && !passwordError && !confirmPasswordError && 
                     name && email && password && confirmPassword && acceptTerms;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center p-4">
      {/* Carte complète avec en-tête bleu et corps blanc */}
      <div className="bg-white rounded-xl shadow-xl overflow-hidden w-full max-w-md">
        
        {/* EN-TÊTE BLEU avec logo et titre */}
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

        {/* CORPS BLANC du formulaire */}
        <div className="p-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-8 text-center">
            Inscrivez-vous en tant qu'Admin
          </h2>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            {/* Champ Nom */}
            <div className="mb-5">
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nom complet"
                required
              />
            </div>
            
            {/* Champ Email avec validation */}
            <div className="mb-5">
              <input
                type="email"
                id="email"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  emailError ? 'border-red-500' : 'border-gray-300'
                }`}
                value={email}
                onChange={handleEmailChange}
                placeholder="Adresse e-mail"
                required
              />
              {emailError && (
                <p className="text-red-500 text-xs mt-1">{emailError}</p>
              )}
              {!emailError && email && (
                <p className="text-green-500 text-xs mt-1">✓ Email valide</p>
              )}
            </div>
            
            {/* Champ Mot de passe avec validation */}
            <div className="mb-5">
              <input
                type="password"
                id="password"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  passwordError ? 'border-red-500' : 'border-gray-300'
                }`}
                value={password}
                onChange={handlePasswordChange}
                placeholder="Créez votre mot de passe"  
                required
              />
              {passwordError && (
                <p className="text-red-500 text-xs mt-1">{passwordError}</p>
              )}
              {!passwordError && password && (
                <p className="text-green-500 text-xs mt-1">✓ Mot de passe valide</p>
              )}
              {/* TEXTE D'AIDE AJOUTÉ ICI */}
              {!password && (
                <p className="text-gray-500 text-xs mt-1">
                  Un mot de passe fort protège votre compte
                </p>
              )}
            </div>

            {/* Champ Confirmation du mot de passe */}
            <div className="mb-5">
              <input
                type="password"
                id="confirmPassword"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  confirmPasswordError ? 'border-red-500' : 'border-gray-300'
                }`}
                value={confirmPassword}
                onChange={handleConfirmPasswordChange}
                placeholder="Confirmer le mot de passe"
                required
              />
              {confirmPasswordError && (
                <p className="text-red-500 text-xs mt-1">{confirmPasswordError}</p>
              )}
              {!confirmPasswordError && confirmPassword && password === confirmPassword && (
                <p className="text-green-500 text-xs mt-1">✓ Les mots de passe correspondent</p>
              )}
            </div>
            
            {/* Case à cocher pour les termes */}
            <div className="mb-6 flex items-start">
              <input
                type="checkbox"
                id="acceptTerms"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                required
              />
              <label htmlFor="acceptTerms" className="ml-2 block text-sm text-gray-700">
                J'accepte les <Link to="/terms" className="text-blue-600 hover:underline">termes et conditions</Link> et la <Link to="/privacy" className="text-blue-600 hover:underline">politique de confidentialité</Link>
              </label>
            </div>
            
            {/* Bouton d'inscription */}
            <button
              type="submit"
              className={`w-full py-3 rounded-lg transition duration-200 font-medium ${
                isFormValid && !loading
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-gray-400 text-gray-200 cursor-not-allowed'
              }`}
              disabled={!isFormValid || loading}
            >
              {loading ? 'Inscription...' : 'S\'inscrire'}
            </button>
          </form>
        </div>

        {/* PIED DE PAGE BLEU avec bouton de connexion */}
        <div className="bg-blue-700 p-6 text-center">
          <div className="flex items-center justify-center space-x-2">
            <span className="text-blue-100 text-sm">Vous avez déjà un compte?</span>
            <Link 
              to="/login" 
              className="bg-white hover:bg-blue-100 text-blue-600 font-medium py-2 px-4 rounded-lg transition duration-200 border border-blue-300"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;