import type { User, CreateUserData } from '../../types/index';
import React from 'react';

interface ModalProps {
  showModal: boolean;
  isModalClosing: boolean;
  editingUser: User | null;
  formData: CreateUserData;
  setFormData: React.Dispatch<React.SetStateAction<CreateUserData>>;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

const Modal = ({
  showModal,
  isModalClosing,
  editingUser,
  formData,
  setFormData,
  onClose,
  onSubmit,
}: ModalProps) => {
  if (!showModal) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-content ${isModalClosing ? 'modal-closing' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-4 py-2 border-b border-gray-500">
          <h3 className="text-white font-bold">{editingUser ? 'Kullanıcıyı Düzenle' : 'Yeni Kullanıcı'}</h3>
          <button className="text-md p-1 rounded-md w-8 h-8 flex items-center justify-center text-white transition-all duration-300 hover:bg-gray-500 cursor-pointer" onClick={onClose}>
            ×
          </button>
        </div>
        <form className="p-6" onSubmit={onSubmit}>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Ad:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Kullanıcı Adı:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">E-posta:</label>
            <input
              type="email"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Telefon:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Website:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Sokak:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.address.street}
              onChange={(e) => setFormData({ ...formData, address: { ...formData.address, street: e.target.value } })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Suite:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.address.suite}
              onChange={(e) => setFormData({ ...formData, address: { ...formData.address, suite: e.target.value } })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Şehir:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.address.city}
              onChange={(e) => setFormData({ ...formData, address: { ...formData.address, city: e.target.value } })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Posta Kodu:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.address.zipcode}
              onChange={(e) => setFormData({ ...formData, address: { ...formData.address, zipcode: e.target.value } })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Enlem:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.address.geo.lat}
              onChange={(e) => setFormData({ ...formData, address: { ...formData.address, geo: { ...formData.address.geo, lat: e.target.value } } })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Boylam:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.address.geo.lng}
              onChange={(e) => setFormData({ ...formData, address: { ...formData.address, geo: { ...formData.address.geo, lng: e.target.value } } })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Şirket Adı:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.company.name}
              onChange={(e) => setFormData({ ...formData, company: { ...formData.company, name: e.target.value } })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Şirket Sloganı:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.company.catchPhrase}
              onChange={(e) => setFormData({ ...formData, company: { ...formData.company, catchPhrase: e.target.value } })}
              required
            />
          </div>
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-white">Şirket BS:</label>
            <input
              type="text"
              className="w-full p-2 rounded-md border border-gray-500 text-white"
              value={formData.company.bs}
              onChange={(e) => setFormData({ ...formData, company: { ...formData.company, bs: e.target.value } })}
              required
            />
          </div>
          <div className="flex items-center gap-2">

            <button type="button" className="bg-gray-500 hover:bg-gray-600 transition-all duration-300 w-full text-sm p-2 rounded-md text-white flex items-center justify-center gap-2 cursor-pointer" onClick={onClose}>
              İptal
            </button>
            <button type="submit" className="bg-blue-900 hover:bg-blue-800 transition-all duration-300 w-full text-sm p-2 rounded-md text-white flex items-center justify-center gap-2 cursor-pointer">
              {editingUser ? 'Güncelle' : 'Oluştur'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;
