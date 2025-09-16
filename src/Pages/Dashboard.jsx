import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

const Dashboard = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  // Récupérer les données utilisateur
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
    }
  }, []);

  // Fonction pour générer les initiales
  const getInitials = (name) => {
    if (!name) return "US";
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Fonction de déconnexion
  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  // Navigation vers le profil
  const handleProfileClick = () => {
    navigate('/profile');
    setShowDropdown(false);
  };

  // Navigation vers les hôtels
  const handleHotelsClick = () => {
    setActivePage('hotels');
    navigate('/hotels');
  };

  // Données de démonstration
  const stats = [
    { icon: '✉️', value: '125', label: 'Formulaires', description: 'Nouveaux contacts', color: 'bg-purple-500' },
    { icon: '💬', value: '40', label: 'Messages', description: 'Messages non lus', color: 'bg-green-500' },
    { icon: '👥', value: '600', label: 'Utilisateurs', description: 'Utilisateurs actifs', color: 'bg-orange-500' },
    { icon: '📧', value: '25', label: 'E-mails', description: 'E-mails envoyés', color: 'bg-red-500' },
    { icon: '🏨', value: '40', label: 'Hôtels', description: 'Hôtels partenaires', color: 'bg-purple-600' },
    { icon: '🏢', value: '02', label: 'Entités', description: 'Groupes hôteliers', color: 'bg-blue-800' }
  ];

  return (
    <div className="flex h-screen bg-blue-50">
      {/* Sidebar Gauche */}
      <div className="w-64 bg-blue-800 text-white shadow-lg relative">
        {/* EN-TÊTE avec logo et titre */}
        <div className="p-6 border-b border-blue-700">
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center mb-2">
              {/* LOGO FORCÉ - Suppression de toute gestion d'erreur */}
              <img 
                src="/images/logo.jpg" 
                alt="Logo Hôtel Manager" 
                className="h-16 w-16 mr-3 object-contain bg-white p-2 rounded-lg" 
                onError={(e) => {
                  
                  e.target.src = '/images/logo.jpg'; 
                  e.target.className = 'h-16 w-16 mr-3 bg-white p-2 rounded-lg flex items-center justify-center';
                  e.target.alt = 'Logo Hôtel Manager';
                }}
              />
              <h1 className="text-xl font-bold text-white">HÔTEL MANAGER</h1>
            </div>
            <p className="text-blue-100 text-xs">Principal</p>
          </div>
        </div>

        {/* Menu Navigation */}
        <nav className="p-0">
          <ul className="space-y-1">
            <li className={activePage === 'dashboard' ? 'bg-blue-100 text-blue-800' : 'hover:bg-blue-700 text-blue-200 hover:text-white'}>
              <Link to="/dashboard" className="flex items-center p-3 w-full" onClick={() => setActivePage('dashboard')}>
                <span className="mr-3">📊</span>Dashboard
              </Link>
            </li>
            <li className={activePage === 'hotels' ? 'bg-blue-100 text-blue-800' : 'hover:bg-blue-700 text-blue-200 hover:text-white'}>
              <Link to="/hotels" className="flex items-center p-3 w-full" onClick={handleHotelsClick}>
                <span className="mr-3">🏨</span>Liste des Hôtels
              </Link>
            </li>
            <li>
              <button onClick={handleLogout} className="flex items-center p-3 w-full text-blue-200 hover:bg-red-600 hover:text-white text-left transition-colors">
                <span className="mr-3">🚪</span>Déconnexion
              </button>
            </li>
          </ul>
        </nav>

        {/* Profil en Bas */}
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

      {/* Contenu Principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input type="text" placeholder="Rechercher..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                <span className="absolute left-3 top-2.5">🔍</span>
              </div>

              <button className="relative p-2 text-gray-600 hover:text-gray-800">
                <span className="text-xl">🔔</span>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">3</span>
              </button>

              {user && (
                <div className="relative">
                  <button className="flex items-center space-x-1 p-2 hover:bg-gray-100 rounded-lg" onClick={() => setShowDropdown(!showDropdown)}>
                    <div className="h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold">{getInitials(user.name)}</span>
                      <div>
                         <span className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full border-2 border-white"></span>
                        
                      </div>
                    </div>
                    <span className="text-gray-400 transform transition-transform">{showDropdown ? '▲' : '▶'}</span>
                  </button>

                  {showDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                      <div className="p-4 border-b border-gray-200">
                        <p className="font-medium text-gray-800">{user.name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Membre depuis {user.created_at ? new Date(user.created_at).toLocaleDateString('fr-FR') : 'date non disponible'}
                        </p>
                      </div>
                      <div className="p-2">
                        <button onClick={handleProfileClick} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md flex items-center">
                          <span className="mr-2">👤</span>Mon Profil
                        </button>
                        <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md flex items-center">
                          <span className="mr-2">🚪</span>Déconnexion
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Bienvenue sur Hotel Manager, {user?.name}!
            </h2>
            <p className="text-gray-600 italic">"L'hospitalité est la première des richesses"</p>
            
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mr-4`}>
                    <span className="text-white text-xl">{stat.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500">{stat.description}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;