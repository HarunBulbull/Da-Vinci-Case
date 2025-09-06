import type { User } from '../../types/index';
import React from 'react';

interface DeleteModalProps {
  showModal: boolean;
  isModalClosing: boolean;
  user: User | null;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  showModal,
  isModalClosing,
  user,
  onClose,
  onConfirm,
}) => {
  if (!showModal) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`modal-content ${isModalClosing ? 'modal-closing' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-2 border-b border-gray-500">
          <h3 className="text-white font-bold">Kullanıcıyı Sil</h3>
          <button className="text-md p-1 rounded-md w-8 h-8 flex items-center justify-center text-white transition-all duration-300 hover:bg-gray-500 cursor-pointer" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
            <svg
              className="w-6 h-6 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>

          <p className="text-sm text-white text-center mb-6">
            <strong>{user?.name}</strong> kullanıcısını silmek istediğinizden emin misiniz?
            Bu işlem geri alınamaz.
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="bg-gray-500 hover:bg-gray-600 transition-all duration-300 w-full text-sm p-2 rounded-md text-white flex items-center justify-center gap-2 cursor-pointer"
              onClick={onClose}
            >
              İptal
            </button>
            <button
              type="button"
              className="bg-red-900 hover:bg-red-800 transition-all duration-300 w-full text-sm p-2 rounded-md text-white flex items-center justify-center gap-2 cursor-pointer"
              onClick={onConfirm}
            >
              Sil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
