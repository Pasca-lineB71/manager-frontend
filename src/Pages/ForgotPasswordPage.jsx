import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [emailError, setEmailError] = useState('');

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

  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    
    if (newEmail) {
      setEmailError(validateEmail(newEmail));
    } else {
      setEmailError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const emailValidationError = validateEmail(email);
    if (emailValidationError) {
      setEmailError(emailValidationError);
      return;
    }

    console.log('Email pour réinitialisation:', email);
    setIsSubmitted(true);
  };

  const isFormValid = email && !emailError;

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
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
            Mot de passe oublié?
          </h2>
          
          <p className="text-gray-600 text-sm mb-6 text-center">
            Entrez votre adresse e-mail ci-dessous et nous vous enverrons des instructions 
            sur la façon de modifier votre mot de passe.
          </p>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit}>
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
              </div>
              
              <button
                type="submit"
                className={`w-full py-3 rounded-lg transition duration-200 font-medium ${
                  isFormValid 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                }`}
                disabled={!isFormValid}
              >
                Envoyer les instructions
              </button>
            </form>
          ) : (
            <div className="text-center">
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4">
                <p className="text-sm">
                  ✅ Instructions envoyées à {email}
                </p>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Vérifiez votre boîte mail et suivez les instructions pour réinitialiser votre mot de passe.
              </p>
            </div>
          )}
        </div>

        {/* PIED DE PAGE GRIS DISCRET */}
        <div className="bg-gray-100 p-4 text-center border-t border-gray-200">
          <Link 
            to="/login" 
            className="text-gray-600 hover:text-gray-800 hover:underline font-medium text-sm"
          >
            ← Retour à la connexion
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;