const API_BASE_URL = 'http://localhost:8000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Authorization': token ? `Bearer ${token}` : '',
    'Accept': 'application/json',
  };
};

// Auth Service
const authService = {
  async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        return {
          success: false,
          error: errorData.message || 'Erreur d\'inscription',
          errors: errorData.errors || {},
        };
      }

      const data = await response.json();
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      return {
        success: data.success,
        token: data.token,
        user: data.user,
      };
    } catch (error) {
      console.error('Erreur API register:', error);
      return { success: false, error: 'Erreur de connexion au serveur' };
    }
  },

  async login(credentials) {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const errorData = await response.json();
        return {
          success: false,
          error: errorData.message || 'Erreur de connexion',
          errors: errorData.errors || {},
        };
      }

      const data = await response.json();
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      return {
        success: data.success,
        token: data.token,
        user: data.user,
      };
    } catch (error) {
      console.error('Erreur API login:', error);
      return { success: false, error: 'Erreur de connexion au serveur' };
    }
  },
};

// Hotel Service
const hotelService = {
  async getAllHotels() {
    try {
      const response = await fetch(`${API_BASE_URL}/hotels`, {
        method: 'GET',
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        const errorData = await response.json();
        return {
          success: false,
          error: errorData.message || 'Erreur lors de la récupération des hôtels',
        };
      }

      const data = await response.json();
      console.log('Réponse getAllHotels:', data);
      return {
        success: data.success,
        data: data.data,
      };
    } catch (error) {
      console.error('Erreur API getAllHotels:', error);
      return { success: false, error: 'Erreur de connexion au serveur' };
    }
  },

  async getHotel(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/hotels/${id}`, {
        method: 'GET',
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        const errorData = await response.json();
        return {
          success: false,
          error: errorData.message || 'Erreur lors de la récupération de l\'hôtel',
        };
      }

      const data = await response.json();
      console.log('Réponse getHotel:', data);
      return {
        success: data.success,
        data: data.data,
      };
    } catch (error) {
      console.error('Erreur API getHotel:', error);
      return { success: false, error: 'Erreur de connexion au serveur' };
    }
  },

  async createHotel(hotelData) {
    try {
      const formData = new FormData();
      formData.append('name', hotelData.name);
      formData.append('city', hotelData.city);
      formData.append('country', hotelData.country);
      formData.append('description', hotelData.description || '');
      formData.append('price_per_night', hotelData.price_per_night);
      if (hotelData.image) {
        formData.append('image', hotelData.image);
      }

      console.log('FormData envoyé pour création:', Array.from(formData.entries()));

      const response = await fetch(`${API_BASE_URL}/hotels`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: formData,
      });

      if (!response.ok) {
        let errorDetail = '';
        try {
          errorDetail = await response.text();
        } catch {
          errorDetail = 'Aucun détail d\'erreur disponible';
        }
        if (response.status === 422) {
          const errorData = JSON.parse(errorDetail);
          return {
            success: false,
            errors: errorData.errors || {},
            error: 'Validation failed',
          };
        }
        throw new Error(`Erreur serveur: ${response.status} ${response.statusText} - ${errorDetail}`);
      }

      const data = await response.json();
      console.log('Réponse createHotel:', data);
      return {
        success: true,
        data: data.data || data,
      };
    } catch (error) {
      console.error('Erreur API createHotel:', error);
      return {
        success: false,
        error: error.message,
        errors: error.errors || {},
      };
    }
  },

  async updateHotel(id, hotelData) {
    try {
      let response;
      if (hotelData.image) {
        // Si une image est incluse, utiliser FormData
        const formData = new FormData();
        formData.append('name', hotelData.name);
        formData.append('city', hotelData.city);
        formData.append('country', hotelData.country);
        formData.append('description', hotelData.description || '');
        formData.append('price_per_night', hotelData.price_per_night);
        formData.append('image', hotelData.image);

        console.log('FormData envoyé pour mise à jour:', Array.from(formData.entries()));

        response = await fetch(`${API_BASE_URL}/hotels/${id}`, {
          method: 'PUT',
          headers: getAuthHeaders(),
          body: formData,
        });
      } else {
        // Sinon, envoyer les données en JSON
        const jsonData = {
          name: hotelData.name,
          city: hotelData.city,
          country: hotelData.country,
          description: hotelData.description || '',
          price_per_night: hotelData.price_per_night,
        };

        console.log('Données JSON envoyées pour mise à jour:', jsonData);

        response = await fetch(`${API_BASE_URL}/hotels/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
          },
          body: JSON.stringify(jsonData),
        });
      }

      if (!response.ok) {
        let errorDetail = '';
        try {
          errorDetail = await response.text();
        } catch {
          errorDetail = 'Aucun détail d\'erreur disponible';
        }
        if (response.status === 422) {
          const errorData = JSON.parse(errorDetail);
          return {
            success: false,
            errors: errorData.errors || {},
            error: 'Validation failed',
          };
        }
        throw new Error(`Erreur serveur: ${response.status} ${response.statusText} - ${errorDetail}`);
      }

      const data = await response.json();
      console.log('Réponse updateHotel:', data);
      return {
        success: true,
        data: data.data || data,
      };
    } catch (error) {
      console.error('Erreur API updateHotel:', error);
      return {
        success: false,
        error: error.message,
        errors: error.errors || {},
      };
    }
  },

  async deleteHotel(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/hotels/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        const errorData = await response.json();
        return {
          success: false,
          error: errorData.message || 'Erreur lors de la suppression',
        };
      }

      const data = await response.json();
      console.log('Réponse deleteHotel:', data);
      return {
        success: data.success,
        message: data.message,
      };
    } catch (error) {
      console.error('Erreur API deleteHotel:', error);
      return { success: false, error: 'Erreur de connexion au serveur' };
    }
  },
};

export { authService, hotelService };