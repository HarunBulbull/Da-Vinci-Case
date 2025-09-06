import type { Post, CreatePostData, User } from '../../types/index';
import { BiX } from 'react-icons/bi';

interface ModalProps {
  showModal: boolean;
  isModalClosing: boolean;
  editingPost: Post | null;
  formData: CreatePostData;
  setFormData: (data: CreatePostData) => void;
  users: User[];
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

const Modal = ({
  showModal,
  isModalClosing,
  editingPost,
  formData,
  setFormData,
  users,
  onClose,
  onSubmit
}: ModalProps) => {
  if (!showModal) return null;

  return (
    <div className="modal-overlay">
      <div
        className={`bg-[rgb(30,30,30)] border border-gray-600 rounded-lg w-full max-w-md transform transition-all duration-300 ${isModalClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
          }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-600">
          <h2 className="text-white text-xl font-semibold">
            {editingPost ? 'Postu Düzenle' : 'Yeni Post'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer"
          >
            <BiX className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Kullanıcı
            </label>
            <select
              value={formData.userId}
              onChange={(e) => setFormData({ ...formData, userId: parseInt(e.target.value) })}
              className="w-full bg-[rgb(40,40,40)] border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors duration-300"
              required
            >
              {users.map(user => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.username})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Başlık
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-[rgb(40,40,40)] border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors duration-300"
              placeholder="Post başlığını girin"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              İçerik
            </label>
            <textarea
              value={formData.body}
              onChange={(e) => setFormData({ ...formData, body: e.target.value })}
              className="w-full bg-[rgb(40,40,40)] border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors duration-300 resize-none"
              placeholder="Post içeriğini girin"
              rows={4}
              required
            />
          </div>

          <div className="flex gap-3 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-md transition-colors duration-300 font-medium"
            >
              İptal
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors duration-300 font-medium"
            >
              {editingPost ? 'Güncelle' : 'Oluştur'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;
