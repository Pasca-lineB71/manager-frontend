import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { hotelService } from '../services/api';
import imageCompression from 'browser-image-compression';

const HotelList = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createMode, setCreateMode] = useState(false);
  const [user, setUser] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [showDropdown, setShowDropdown] = useState(false); // Ajout de l'état manquant
  const navigate = useNavigate();

  // Formulaire - États
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [description, setDescription] = useState('');
  const [pricePerNight, setPricePerNight] = useState('');
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});

  // Récupération de l'utilisateur
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Récupération des hôtels
  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      const response = await hotelService.getAllHotels();
      if (response.success) {
        setHotels(response.data || []);
      } else {
        setSubmitError(response.error || 'Erreur lors de la récupération des hôtels');
      }
    } catch (error) {
      console.error('Erreur dans fetchHotels:', error);
      setSubmitError('Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const options = {
      maxSizeMB: 5,
      maxWidthOrHeight: 1024,
      useWebWorker: true
    };

    try {
      const compressedFile = await imageCompression(file, options);
      setImage(compressedFile);
    } catch (error) {
      console.error('Erreur compression image:', error);
      setErrors(prev => ({ ...prev, image: 'Erreur lors de la compression de l\'image' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Nom* requis";
    if (!city.trim()) newErrors.city = "Ville* requise";
    if (!country.trim()) newErrors.country = "Pays* requis";
    if (!pricePerNight || pricePerNight <= 0) newErrors.price_per_night = "Prix par nuit requis";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    try {
      const response = await hotelService.createHotel({
        name: name.trim(),
        city: city.trim(),
        country: country.trim(),
        description: description.trim(),
        price_per_night: parseFloat(pricePerNight),
        image: image
      });

      if (response.success) {
        setCreateMode(false);
        setName('');
        setCity('');
        setCountry('');
        setDescription('');
        setPricePerNight('');
        setImage(null);
        setErrors({});
        fetchHotels();
      } else {
        if (response.errors) {
          setErrors(response.errors);
        } else {
          setSubmitError(response.error || 'Erreur lors de la création de l\'hôtel');
        }
      }
    } catch (error) {
      console.error('Erreur dans handleSubmit:', error);
      setSubmitError('Erreur de connexion au serveur');
    }
  };

  const handleCancel = () => {
    setCreateMode(false);
    setName('');
    setCity('');
    setCountry('');
    setDescription('');
    setPricePerNight('');
    setImage(null);
    setErrors({});
    setSubmitError('');
  };

  const handleLogout = async () => {
    try {
      // Implémentez votre service de déconnexion ici
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
    } catch (error) {
      console.error('Erreur de déconnexion:', error);
    }
  };

  const getInitials = (name) => {
    if (!name) return "US";
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="flex h-screen bg-blue-50 relative">
      {/* Sidebar */}
      <div className="w-64 bg-blue-800 text-white shadow-lg relative z-10">
        <div className="p-6 border-b border-blue-700 flex flex-col items-center">
          <div className="flex items-center mb-2">
            <img src="/images/logo.jpg" alt="Logo" className="h-16 w-16 bg-white p-2 rounded-lg mr-3"/>
            <h1 className="text-xl font-bold text-white">HÔTEL MANAGER</h1>
          </div>
          <p className="text-blue-100 text-xs">Principal</p>
        </div>
        <nav className="p-0">
          <ul className="space-y-1">
            <li className="hover:bg-blue-700 text-blue-200 hover:text-white">
              <button onClick={() => navigate('/dashboard')} className="flex items-center p-3 w-full">
                <span className="mr-3">📊</span>Dashboard
              </button>
            </li>
            <li className="bg-blue-100 text-blue-800">
              <button onClick={() => navigate('/hotels')} className="flex items-center p-3 w-full">
                <span className="mr-3">🏨</span>Liste des Hôtels
              </button>
            </li>
          </ul>
        </nav>

        {user && (
          <div className="absolute bottom-0 w-64 p-4 border-t border-blue-700 flex items-center">
            <div className="h-10 w-10 bg-white text-blue-800 rounded-full flex items-center justify-center">
              <span className="font-bold">{getInitials(user.name)}</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs flex items-center">
                <span className="h-2 w-2 bg-green-400 rounded-full mr-1"></span>
                En ligne
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex justify-between items-center z-10">
          <h1 className="text-2xl font-bold text-gray-800">Liste des Hôtels</h1>
          <div className="flex items-center space-x-2">
            <input type="text" placeholder="Rechercher..." className="pl-3 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"/>
            <button className="relative p-2 text-gray-600 hover:text-gray-800">
              <span className="text-xl">🔔</span>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">3</span>
            </button>
            {user && (
              <div className="relative">
                <button className="flex items-center space-x-1 p-2 hover:bg-gray-100 rounded-lg" onClick={() => setShowDropdown(!showDropdown)}>
                  <div className="relative">
                    <div className="h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold">{getInitials(user.name)}</span>
                    </div>
                    <span className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full border-2 border-white"></span>
                  </div>
                  <span className="text-gray-400 transform transition-transform">{showDropdown ? '▲' : '▶'}</span>
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                    <div className="p-4 border-b border-gray-200">
                      <p className="font-medium text-gray-800">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <p className="text-xs text-gray-500 mt-1 flex items-center">
                        <span className="h-2 w-2 bg-green-400 rounded-full mr-1"></span>
                        En ligne
                      </p>
                    </div>
                    <div className="p-2">
                      <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md flex items-center">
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
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-6">
          {submitError && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {submitError}
            </div>
          )}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Hôtels {hotels.length}</h2>
            <button 
              onClick={() => setCreateMode(true)} 
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              + Créer un hôtel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? <p>Chargement...</p> :
              hotels.length === 0 ? <p>Aucun hôtel disponible</p> :
                hotels.map(h => (
                  <div key={h.id} className="bg-white p-4 rounded shadow hover:shadow-lg transition-shadow">
                    {h.image && (
                      <img 
                        src={`http://localhost:8000/storage/${h.image}`} 
                        alt={h.name}
                        className="w-full h-48 object-cover rounded mb-4"
                      />
                    )}
                    <div className="mb-2">
                      <span className="text-xs text-blue-500 font-mono bg-blue-50 px-2 py-1 rounded">
                        #{h.id}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{h.name}</h3>
                    <p className="text-gray-600 text-sm mb-1">{h.city}, {h.country}</p>
                    <p className="text-green-600 font-bold text-lg mb-2">{h.price_per_night} XOF/nuit</p>
                    <p className="text-sm text-gray-500 mb-4">{h.description}</p>
                    <div className="flex justify-end">
                      <button 
                        onClick={() => navigate(`/hotels/${h.id}`)} 
                        className="bg-blue-600 text-white py-1 px-3 rounded text-sm hover:bg-blue-700"
                      >
                        Voir
                      </button>
                    </div>
                  </div>
                ))
            }
          </div>
        </main>
      </div>

      {/* Formulaire de création */}
      {createMode && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div 
            className="absolute inset-0 bg-blue-50 bg-opacity-10"
            onClick={handleCancel}
          ></div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative z-60 border border-gray-200 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Créer un nouvel hôtel</h3>
              <button 
                onClick={handleCancel}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            {submitError && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block mb-1 font-medium">Nom *</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  className={`w-full border p-2 rounded ${errors.name ? 'border-red-500' : 'border-gray-300'}`} 
                  placeholder="Nom de l'hôtel"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div className="mb-4">
                <label className="block mb-1 font-medium">Ville *</label>
                <input 
                  type="text" 
                  value={city} 
                  onChange={(e) => setCity(e.target.value)} 
                  className={`w-full border p-2 rounded ${errors.city ? 'border-red-500' : 'border-gray-300'}`} 
                  placeholder="Ville de l'hôtel"
                />
                {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
              </div>

              <div className="mb-4">
                <label className="block mb-1 font-medium">Pays *</label>
                <input 
                  type="text" 
                  value={country} 
                  onChange={(e) => setCountry(e.target.value)} 
                  className={`w-full border p-2 rounded ${errors.country ? 'border-red-500' : 'border-gray-300'}`} 
                  placeholder="Pays de l'hôtel"
                />
                {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
              </div>

              <div className="mb-4">
                <label className="block mb-1 font-medium">Prix par nuit (XOF) *</label>
                <input 
                  type="number" 
                  value={pricePerNight} 
                  onChange={(e) => setPricePerNight(e.target.value)} 
                  className={`w-full border p-2 rounded ${errors.price_per_night ? 'border-red-500' : 'border-gray-300'}`} 
                  placeholder="Prix par nuit"
                  step="0.01"
                  min="0"
                />
                {errors.price_per_night && <p className="text-red-500 text-sm mt-1">{errors.price_per_night}</p>}
              </div>

              <div className="mb-4">
                <label className="block mb-1 font-medium">Description</label>
                <textarea 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                  className="w-full border border-gray-300 p-2 rounded"
                  rows="3"
                  placeholder="Description de l'hôtel"
                ></textarea>
              </div>

              <div className="mb-4">
                <label className="block mb-1 font-medium">Image (JPG, JPEG, PNG - max 5MB)</label>
                <div className="border border-dashed border-gray-300 p-4 rounded text-center">
                  <input 
                    type="file" 
                    accept=".jpg,.jpeg,.png" 
                    onChange={handleImageChange} 
                    className="hidden" 
                    id="hotel-image"
                  />
                  <label 
                    htmlFor="hotel-image" 
                    className="cursor-pointer bg-blue-50 text-blue-600 px-4 py-2 rounded inline-block mb-2"
                  >
                    Choisir une image
                  </label>
                  <p className="text-sm text-gray-500">
                    {image ? image.name : 'Aucun fichier choisi'}
                  </p>
                </div>
                {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image}</p>}
              </div>

              <div className="flex justify-end space-x-2 mt-6">
                <button 
                  type="button" 
                  onClick={handleCancel} 
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                >
                  Annuler
                </button>
                <button 
                  type="submit" 
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  + Ajouter l'hôtel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotelList;