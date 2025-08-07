import React, { useState } from 'react';
import { X, LogIn, Building2, AlertCircle } from 'lucide-react';
import { Pharmacy } from '../lib/types';
import { getPharmacyByEmail, createPharmacy } from '../services/apiService';

interface LoginFormProps {
  onLogin: (pharmacy: Pharmacy) => void;
  onClose: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, onClose }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    address: '',
    phoneNumber: '',
    googleMapsUrl: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (isSignUp) {
        // Create pharmacy profile
        const newPharmacy = await createPharmacy({
          name: formData.name,
          email: formData.email,
          address: formData.address,
          phoneNumber: formData.phoneNumber,
          googleMapsUrl: formData.googleMapsUrl
        });
        
        onLogin(newPharmacy);
      } else {
        // Get pharmacy profile (simplified login without Firebase auth)
        const pharmacy = await getPharmacyByEmail(formData.email);
        if (pharmacy) {
          onLogin(pharmacy);
        } else {
          throw new Error('Profil pharmacie non trouvé');
        }
      }
    } catch (error: any) {
      console.error('Authentication error:', error);
      setError(error.message || 'Erreur de connexion');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl max-w-sm sm:max-w-md w-full border border-green-100 mx-2">
        <div className="flex items-center justify-between p-6 border-b border-green-100 bg-gradient-to-r from-green-50 to-blue-50">
          <div>
            <h2 className="text-lg sm:text-2xl font-bold text-green-800">
              {isSignUp ? 'Inscription Pharmacie' : 'Connexion Pharmacie'}
            </h2>
            <p className="text-sm sm:text-base text-green-600 mt-1">
              {isSignUp ? 'Créez votre compte pharmacie' : 'Connectez-vous pour gérer vos produits'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-green-400 hover:text-green-600 transition-colors p-1 rounded-lg hover:bg-green-100"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 text-red-800 mb-2">
                <AlertCircle className="h-5 w-5" />
                <span className="font-medium">Erreur</span>
              </div>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {isSignUp && (
            <>
              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  Nom de la pharmacie *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Pharmacie Centrale"
                  className="w-full px-3 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  Adresse *
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  placeholder="123 Rue de la Santé, Paris"
                  className="w-full px-3 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  Numéro de téléphone *
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  required
                  placeholder="+213 21 123 456"
                  className="w-full px-3 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  Lien Google Maps (optionnel)
                </label>
                <input
                  type="url"
                  name="googleMapsUrl"
                  value={formData.googleMapsUrl}
                  onChange={handleInputChange}
                  placeholder="https://maps.google.com/?q=votre+pharmacie"
                  className="w-full px-3 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/80"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-green-700 mb-2">
              Email de la pharmacie
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="pharmacie@exemple.com"
              className="w-full px-3 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/80"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-green-700 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              placeholder="••••••••"
              className="w-full px-3 py-2 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white/80"
            />
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-green-600 hover:text-green-700 text-xs sm:text-sm font-medium"
            >
              {isSignUp 
                ? 'Déjà un compte ?' 
                : 'Créer un compte'
              }
            </button>
          </div>

          <div className="flex justify-end gap-4 pt-4 border-t border-green-100">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200"
              disabled={isLoading}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  {isSignUp ? 'Inscription...' : 'Connexion...'}
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  {isSignUp ? 'S\'inscrire' : 'Se connecter'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;