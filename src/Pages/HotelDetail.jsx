import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { hotelService } from '../services/api';

const HotelDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    country: '',
    description: '',
    price_per_night: '',
    image: null,
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  const fetchHotel = useCallback(async () => {
    try {
      const response = await hotelService.getHotel(id);
      if (response.success) {
        setHotel(response.data);
        setFormData({
          name: response.data.name,
          city: response.data.city,
          country: response.data.country,
          description: response.data.description || '',
          price_per_night: response.data.price_per_night || '',
          image: null,
        });
      } else {
        setSubmitError('Erreur lors de la récupération de l\'hôtel');
      }
    } catch (error) {
      console.error('Erreur dans fetchHotel:', error);
      setSubmitError('Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchHotel();
  }, [id, fetchHotel]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
      setErrors(prev => ({ ...prev, image: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Nom requis";
    if (!formData.city.trim()) newErrors.city = "Ville requise";
    if (!formData.country.trim()) newErrors.country = "Pays requis";
    if (!formData.price_per_night || formData.price_per_night <= 0) newErrors.price_per_night = "Prix par nuit requis";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    try {
      const response = await hotelService.updateHotel(id, {
        name: formData.name.trim(),
        city: formData.city.trim(),
        country: formData.country.trim(),
        description: formData.description.trim(),
        price_per_night: parseFloat(formData.price_per_night),
        image: formData.image
      });

      if (response.success) {
        setEditMode(false);
        fetchHotel();
      } else {
        if (response.errors) {
          setErrors(response.errors);
        } else {
          setSubmitError(response.error || 'Erreur lors de la mise à jour');
        }
      }
    } catch (error) {
      console.error('Erreur dans handleSubmit:', error);
      setSubmitError('Erreur de connexion au serveur');
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirm) {
      setDeleteConfirm(true);
      setTimeout(() => setDeleteConfirm(false), 5000);
      return;
    }
    try {
      const response = await hotelService.deleteHotel(id);
      if (response.success) {
        navigate('/hotels');
      } else {
        setSubmitError(response.error || 'Erreur lors de la suppression');
      }
    } catch (error) {
      console.error('Erreur dans handleDelete:', error);
      setSubmitError('Erreur de connexion au serveur');
    }
  };

  const handleCancel = () => {
    setEditMode(false);
    setErrors({});
    setSubmitError('');
  };

  if (loading) return <div className="p-6 text-center">Chargement...</div>;

  if (!hotel) return <div className="p-6 text-center text-red-500">Hôtel non trouvé</div>;

  return (
    <div className="flex h-screen bg-blue-50">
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
      </div>

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex justify-between items-center z-10">
          <h1 className="text-2xl font-bold text-gray-800">Détails de l'Hôtel</h1>
          <div className="flex space-x-2">
            <button 
              onClick={() => setEditMode(true)} 
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Modifier
            </button>
            <button 
              onClick={() => navigate('/hotels')} 
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Retour à la liste
            </button>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-6">
          {submitError && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {submitError}
            </div>
          )}

          {editMode ? (
            // Mode édition
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold mb-4">Modifier l'hôtel</h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block mb-1 font-medium">Nom *</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name} 
                    onChange={handleInputChange} 
                    className={`w-full border p-2 rounded ${errors.name ? 'border-red-500' : 'border-gray-300'}`} 
                    placeholder="Nom de l'hôtel"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div className="mb-4">
                  <label className="block mb-1 font-medium">Ville *</label>
                  <input 
                    type="text" 
                    name="city"
                    value={formData.city} 
                    onChange={handleInputChange} 
                    className={`w-full border p-2 rounded ${errors.city ? 'border-red-500' : 'border-gray-300'}`} 
                    placeholder="Ville de l'hôtel"
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>

                <div className="mb-4">
                  <label className="block mb-1 font-medium">Pays *</label>
                  <input 
                    type="text" 
                    name="country"
                    value={formData.country} 
                    onChange={handleInputChange} 
                    className={`w-full border p-2 rounded ${errors.country ? 'border-red-500' : 'border-gray-300'}`} 
                    placeholder="Pays de l'hôtel"
                  />
                  {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
                </div>

                <div className="mb-4">
                  <label className="block mb-1 font-medium">Prix par nuit (XOF) *</label>
                  <input 
                    type="number" 
                    name="price_per_night"
                    value={formData.price_per_night} 
                    onChange={handleInputChange} 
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
                    name="description"
                    value={formData.description} 
                    onChange={handleInputChange} 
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
                      onChange={handleImageChange} 
                      className="hidden" 
                      id="hotel-image-edit"
                    />
                    <label 
                      htmlFor="hotel-image-edit" 
                      className="cursor-pointer bg-blue-50 text-blue-600 px-4 py-2 rounded inline-block mb-2"
                    >
                      Choisir une nouvelle image
                    </label>
                    <p className="text-sm text-gray-500">
                      {formData.image ? formData.image.name : 'Aucune nouvelle image'}
                    </p>
                    {hotel.image && (
                      <div className="mt-2">
                        <p className="text-xs text-gray-500">Image actuelle : {hotel.image}</p>
                        <img src={`http://localhost:8000/storage/${hotel.image}`} alt="Image actuelle" className="w-20 h-20 object-cover rounded mt-1" />
                      </div>
                    )}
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
                    Mettre à jour l'hôtel
                  </button>
                </div>
              </form>
            </div>
          ) : (
            // Mode vue
            <div className="bg-white rounded-xl shadow-lg p-6">
              {/* Image */}
              <div className="text-center mb-6">
                {hotel.image ? (
                  <img 
                    src={`http://localhost:8000/storage/${hotel.image}`} 
                    alt={hotel.name}
                    className="w-full max-w-md mx-auto h-64 object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-full max-w-md mx-auto h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500 text-lg">Aucune image</span>
                  </div>
                )}
              </div>

              <hr className="my-6 border-gray-200" />

              {/* Informations générales */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">Informations générales</h3>
                  <div className="space-y-2">
                    <p><span className="font-medium">Nom:</span> {hotel.name}</p>
                    <p><span className="font-medium">Identifiant:</span> #{hotel.id}</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">Description</h3>
                  <p className="text-gray-600">{hotel.description || 'Aucune description'}</p>
                </div>
              </div>

              <hr className="my-6 border-gray-200" />

              {/* Métadonnées */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-800">Métadonnées</h3>
                  <div className="space-y-2">
                    <p><span className="font-medium">Créé le:</span> {new Date(hotel.created_at).toLocaleDateString('fr-FR')}</p>
                    <p><span className="font-medium">Dernière modification:</span> {new Date(hotel.updated_at).toLocaleDateString('fr-FR')}</p>
                  </div>
                </div>
              </div>

              <hr className="my-6 border-gray-200" />

              {/* Pied de page */}
              <div className="flex justify-end space-x-2">
                <button 
                  onClick={() => setDeleteConfirm(true)} 
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Supprimer
                </button>
                <button 
                  onClick={() => setEditMode(true)} 
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Modifier
                </button>
                <button 
                  onClick={() => navigate('/hotels')} 
                  className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                >
                  Retour à la liste
                </button>
              </div>

              {deleteConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
                    <h3 className="text-lg font-bold mb-4">Confirmer la suppression</h3>
                    <p className="text-gray-600 mb-6">Êtes-vous sûr de vouloir supprimer l'hôtel "{hotel.name}" ? Cette action est irréversible.</p>
                    <div className="flex justify-end space-x-2">
                      <button 
                        onClick={() => setDeleteConfirm(false)} 
                        className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                      >
                        Annuler
                      </button>
                      <button 
                        onClick={handleDelete} 
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                      >
                        Confirmer
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default HotelDetail;