import { BiX, BiTrash } from 'react-icons/bi';
import type { Post } from '../../types/index';

interface DeleteModalProps {
  showModal: boolean;
  isModalClosing: boolean;
  post: Post | null;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteModal = ({
  showModal,
  isModalClosing,
  post,
  onClose,
  onConfirm
}: DeleteModalProps) => {
  if (!showModal || !post) return null;

  return (
    <div className="modal-overlay">
      <div
        className={`bg-[rgb(30,30,30)] border border-gray-600 rounded-lg w-full max-w-md transform transition-all duration-300 ${isModalClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
          }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-600">
          <h2 className="text-white text-xl font-semibold flex items-center gap-2">
            <BiTrash className="w-5 h-5 text-red-400" />
            Post Sil
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
          >
            <BiX className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <p className="text-gray-300 mb-4">
              <b>{post.title}</b> Başlıklı postu silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
            </p>


            <div className="flex gap-3">

              <button
                onClick={onClose}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-md transition-colors duration-300 font-medium"
              >
                İptal
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-md transition-colors duration-300 font-medium flex items-center justify-center gap-2"
              >
                <BiTrash className="w-4 h-4" />
                Sil
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
