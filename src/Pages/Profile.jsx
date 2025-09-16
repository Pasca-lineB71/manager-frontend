import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setName(userData.name);
      setEmail(userData.email);
    }
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    console.log('🔍 DEBUT handleUpdate');
    console.log('Token:', localStorage.getItem('token'));
    console.log('Données envoyées:', { name, email });

    try {
      const response = await fetch('http://localhost:8000/api/profile/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ name, email })
      });

      console.log('📡 Response status:', response.status);

      const result = await response.json();
      console.log('📦 Response data:', result);

      if (result.success) {
        console.log('✅ Succès');
        localStorage.setItem('user', JSON.stringify(result.user));
        setUser(result.user);
        setEditing(false);
        setMessage('Profil mis à jour avec succès !');
        setTimeout(() => setMessage(''), 3000);
      } else {
        console.log('❌ Erreur API:', result);
        setMessage(result.message || 'Erreur lors de la mise à jour');
      }
    } catch (error) {
      console.error('💥 Erreur complète:', error);
      setMessage('Erreur de connexion au serveur');
    }
  };

  const getInitials = (name) => {
    if (!name) return "US";
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
  };

  if (!user) return <div>Chargement...</div>;

  return (
    <div className="flex h-screen bg-blue-50">
      <div className="w-64 bg-blue-800 text-white shadow-lg relative">
        <div className="p-6 border-b border-blue-700">
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center mb-2">
              {!logoError ? (
                <img 
                  src="/images/logo.jpg" 
                  alt="Logo Hôtel Manager" 
                  className="h-16 w-16 mr-3 object-contain" 
                  onError={() => setLogoError(true)}
                />
              ) : (
                <div className="h-16 w-16 bg-white rounded-lg flex items-center justify-center mr-3">
                  <span className="text-blue-800 font-bold text-lg">HM</span>
                </div>
              )}
              <h1 className="text-xl font-bold text-white">HÔTEL MANAGER</h1>
            </div>
            <p className="text-blue-100 text-xs mt-4">Principal</p>
          </div>
        </div>

        <nav className="p-0 mt-20">
          <ul className="space-y-1">
            <li className="hover:bg-blue-700 text-blue-200 hover:text-white">
              <Link to="/dashboard" className="flex items-center p-3 w-full">
                <span className="mr-3">📊</span>
                Retour au Dashboard
              </Link>
            </li>
          </ul>
        </nav>

        {user && (
          <div className="absolute bottom-0 w-64 p-4 border-t border-blue-700">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-white text-blue-800 rounded-full flex items-center justify-center">
                <span className="font-bold">{getInitials(user.name)}</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-green-400 flex items-center">
                  <span className="h-2 w-2 bg-green-400 rounded-full mr-1"></span>
                  En ligne
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Mon Profil</h1>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl mx-auto">
            {message && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                {message}
              </div>
            )}

            <div className="mb-6 bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4 text-blue-800">Informations personnelles</h2>
              
              {!editing ? (
                <div className="space-y-3">
                  <p><span className="font-medium">👤 Nom :</span> {user.name}</p>
                  <p><span className="font-medium">📧 Email :</span> {user.email}</p>
                  <button
                    onClick={() => setEditing(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-3"
                  >
                    ✏️ Modifier mes informations
                  </button>
                </div>
              ) : (
                <form onSubmit={handleUpdate} className="space-y-4">
                  <div>
                    <label className="block font-medium mb-2">Nom</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block font-medium mb-2">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                    >
                      💾 Enregistrer
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
                    >
                      ❌ Annuler
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="mb-6 bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4 text-blue-800">Informations du compte</h2>
              <div className="space-y-3">
                <p><span className="font-medium">🆔 ID :</span> {user.id}</p>
                <p><span className="font-medium">📅 Membre depuis :</span> {new Date(user.created_at).toLocaleDateString('fr-FR')}</p>
                <p><span className="font-medium">🎯 Rôle :</span> {user.role || 'Admin'}</p>
                <p><span className="font-medium">🟢 Statut :</span> <span className="text-green-600">Actif</span></p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4 text-blue-800">Sécurité</h2>
              <div className="space-y-3">
                <button className="w-full text-left bg-blue-50 p-4 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors">
                  <span className="mr-2">🔐</span>
                  Changer mon mot de passe
                </button>
                <button className="w-full text-left bg-red-50 p-4 rounded-lg border border-red-200 hover:bg-red-100 transition-colors">
                  <span className="mr-2">🚪</span>
                  Se déconnecter de tous les appareils
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;