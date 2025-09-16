import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl p-8">
        {/* Header avec bouton retour */}
        <div className="flex items-center mb-8">
          <Link 
            to="/register" 
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            ← Retour à l'inscription
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Politique de Confidentialité
        </h1>

        <div className="prose max-w-none space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-gray-700">1. Données collectées</h2>
            <p className="text-gray-600">
              Nous collectons : nom, adresse email, et mot de passe pour la création de votre compte administrateur.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-700">2. Utilisation des données</h2>
            <p className="text-gray-600">
              Vos données sont utilisées exclusivement pour :
            </p>
            <ul className="text-gray-600 list-disc list-inside ml-4">
              <li>Authentification et sécurité du compte</li>
              <li>Communication relative au service</li>
              <li>Amélioration de l'expérience utilisateur</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-700">3. Protection des données</h2>
            <p className="text-gray-600">
              Nous implementons des mesures de sécurité techniques et organisationnelles pour protéger vos données contre tout accès non autorisé.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-700">4. Cookies</h2>
            <p className="text-gray-600">
              Nous utilisons des cookies de session pour maintenir votre connexion et des cookies analytiques pour améliorer notre service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-700">5. Vos droits</h2>
            <p className="text-gray-600">
              Vous avez le droit d'accéder, de modifier, de supprimer vos données personnelles en nous contactant à privacy@redproduct.com.
            </p>
          </section>

          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <p className="text-green-700 font-medium">
              🔐 Nous prenons la protection de vos données très au sérieux.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;