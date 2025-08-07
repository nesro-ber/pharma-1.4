import React, { useState } from 'react';
import { X, Building2, Mail, Lock, Phone, MapPin, HelpCircle, ExternalLink } from 'lucide-react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { addDoc, collection } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

interface RegisterFormProps {
  onClose: () => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onClose }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showMapsHelp, setShowMapsHelp] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    pharmacyName: '',
    address: '',
    phoneNumber: '',
    googleMapsUrl: '',
    accountType: 'pharmacy' as 'pharmacy' | 'grossiste' | 'labo',
    laboratoryName: 'Seidal' as 'Seidal' | 'Merinar' | 'Biopharm' | 'Sanofi' | 'Pfizer' | 'Novartis' | 'Autre'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    // Google Maps URL only required for pharmacy accounts
    if (formData.accountType === 'pharmacy') {
      if (!formData.googleMapsUrl) {
        setError('L\'URL Google Maps est obligatoire pour la géolocalisation des pharmacies');
        return;
      }

      // Basic validation for Google Maps URL - accept all valid Google Maps URL formats
      const isValidMapsUrl = formData.googleMapsUrl.includes('maps.google.com') || 
                            formData.googleMapsUrl.includes('goo.gl/maps') || 
                            formData.googleMapsUrl.includes('maps.app.goo.gl') ||
                            formData.googleMapsUrl.includes('goo.gl') && formData.googleMapsUrl.includes('maps');
      
      if (!isValidMapsUrl) {
        setError('Veuillez entrer une URL Google Maps valide');
        return;
      }
    }

    try {
      setLoading(true);
      setError('');
      
      // Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;
      
      // Create document in appropriate collection based on account type
      const collectionName = formData.accountType === 'grossiste' ? 'grossistes' : 
                            formData.accountType === 'labo' ? 'labos' : 'pharmacies';
      
      // Prepare document data - only include laboratoryName for laboratory accounts
      const documentData: any = {
        name: formData.pharmacyName,
        email: formData.email,
        address: formData.address,
        phoneNumber: formData.phoneNumber,
        googleMapsUrl: formData.googleMapsUrl,
        accountType: formData.accountType,
        userId: user.uid,
        createdAt: new Date().toISOString()
      };
      
      // Only add laboratoryName for laboratory accounts
      if (formData.accountType === 'labo') {
        documentData.laboratoryName = formData.laboratoryName;
      }
      
      await addDoc(collection(db, collectionName), documentData);
      
      console.log(`New ${formData.accountType} registered:`, formData.pharmacyName);
      onClose();
    } catch (error: any) {
      console.error('Error registering:', error);
      if (error.code === 'auth/email-already-in-use') {
        setError('Cette adresse email est déjà utilisée');
      } else if (error.code === 'auth/invalid-email') {
        setError('Adresse email invalide');
      } else if (error.code === 'auth/weak-password') {
        setError('Le mot de passe est trop faible');
      } else {
        setError(`Erreur d'inscription: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-2">
            <Building2 className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-semibold">
              {formData.accountType === 'grossiste' ? 'Inscription Grossiste' : 
               formData.accountType === 'labo' ? 'Inscription Laboratoire' : 'Inscription Pharmacie'}
            </h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Building2 className="inline h-4 w-4 mr-1" />
              Nom de l'établissement
            </label>
            <input
              type="text"
              name="pharmacyName"
              value={formData.pharmacyName}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={formData.accountType === 'grossiste' ? 'Grossiste Central' : 
                          formData.accountType === 'labo' ? 'Laboratoire Seidal' : 'Pharmacie Centrale'}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type de compte
            </label>
            <select
              name="accountType"
              value={formData.accountType}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="pharmacy">Pharmacie (Détaillant)</option>
              <option value="grossiste">Grossiste (Laboratoires)</option>
              <option value="labo">Laboratoire (Fabricant)</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              {formData.accountType === 'grossiste' ? 
                'Accès aux filtres par laboratoire (Seidal, Merinar, etc.)' : 
                formData.accountType === 'labo' ?
                'Accès uniquement aux produits de votre laboratoire' :
                'Gestion des produits et médicaments'
              }
            </p>
          </div>

          {/* Laboratory Selection for Laboratory Accounts */}
          {formData.accountType === 'labo' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🧪 Laboratoire représenté
              </label>
              <select
                name="laboratoryName"
                value={formData.laboratoryName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="Seidal">Seidal</option>
                <option value="Merinar">Merinar</option>
                <option value="Biopharm">Biopharm</option>
                <option value="Sanofi">Sanofi</option>
                <option value="Pfizer">Pfizer</option>
                <option value="Novartis">Novartis</option>
                <option value="Autre">Autre</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Sélectionnez le laboratoire que vous représentez. Vous ne pourrez voir que les produits de ce laboratoire.
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Mail className="inline h-4 w-4 mr-1" />
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="pharmacie@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Lock className="inline h-4 w-4 mr-1" />
              Mot de passe
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              minLength={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Minimum 6 caractères"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Lock className="inline h-4 w-4 mr-1" />
              Confirmer le mot de passe
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Répétez le mot de passe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="inline h-4 w-4 mr-1" />
              Adresse
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              required
              rows={2}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="123 Rue de la Santé"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Phone className="inline h-4 w-4 mr-1" />
              Téléphone
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="+213 21 123 456"
            />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <label className="block text-sm font-medium text-gray-700">
                🗺️ Google Maps URL (obligatoire)
              </label>
              <button
                type="button"
                onClick={() => setShowMapsHelp(!showMapsHelp)}
                className="text-blue-500 hover:text-blue-600 transition-colors"
                title="Comment obtenir l'URL Google Maps"
              >
                <HelpCircle className="h-4 w-4" />
              </button>
            </div>
            <input
              type="url"
              name="googleMapsUrl"
              value={formData.googleMapsUrl}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://maps.google.com/?q=..."
            />
            <p className="text-xs text-gray-500 mt-1">
              Nécessaire pour la géolocalisation et le tri par proximité.
            </p>
            
            {/* Help Instructions */}
            {showMapsHelp && (
              <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="text-sm font-medium text-blue-800 mb-2">Comment obtenir votre URL Google Maps :</h4>
                <ol className="text-xs text-blue-700 space-y-1 list-decimal list-inside">
                  <li>Allez sur <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-800">Google Maps</a></li>
                  <li>Recherchez le nom de votre {formData.accountType === 'grossiste' ? 'entreprise' : formData.accountType === 'labo' ? 'laboratoire' : 'pharmacie'}</li>
                  <li>Cliquez sur votre établissement dans les résultats</li>
                  <li>Copiez l'URL complète de la page et collez-la ici</li>
                </ol>
                <div className="mt-2 p-2 bg-white border border-blue-100 rounded text-xs">
                  <strong>Exemple d'URL valide :</strong><br />
                  <code className="text-blue-600">https://maps.google.com/maps/place/Pharmacie+Centrale/@36.7538,3.0588</code>
                </div>
              </div>
            )}
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Inscription...' : "S'inscrire"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;