import React from 'react';
import { Link } from 'react-router-dom';

const TermsPage = () => {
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
          Termes et Conditions d'Utilisation
        </h1>

        <div className="prose max-w-none space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-gray-700">1. Acceptation des conditions</h2>
            <p className="text-gray-600">
              En utilisant RED PRODUCT, vous acceptez pleinement et sans réserve les présentes conditions d'utilisation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-700">2. Compte utilisateur</h2>
            <p className="text-gray-600">
              Vous êtes responsable de la confidentialité de votre mot de passe et de toutes les activités sous votre compte.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-700">3. Propriété intellectuelle</h2>
            <p className="text-gray-600">
              Tout le contenu de RED PRODUCT est la propriété exclusive de notre entreprise et est protégé par les lois sur la propriété intellectuelle.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-700">4. Limitations de responsabilité</h2>
            <p className="text-gray-600">
              RED PRODUCT ne peut être tenu responsable des dommages indirects résultant de l'utilisation du service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-700">5. Modification des conditions</h2>
            <p className="text-gray-600">
              Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications prendront effet dès leur publication.
            </p>
          </section>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="text-blue-700 font-medium">
              📅 Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;