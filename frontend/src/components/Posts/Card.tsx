import type { Post } from '../../types/index';
import { TbEditCircle } from 'react-icons/tb';
import { IoMdTrash } from 'react-icons/io';

interface CardProps {
  post: Post;
  handleEdit: (post: Post) => void;
  handleDelete: (post: Post) => void;
  getUserName: (userId: number) => string;
}

const Card = ({ post, handleEdit, handleDelete, getUserName }: CardProps) => {
  return (
    <div className="bg-[rgb(39,39,39)] rounded-lg p-6 hover:border-gray-400 transition-all duration-300 group h-full flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <h3 className="text-white text-lg font-semibold transition-colors duration-300">
            {post.title}
          </h3>
        </div>

        <div className="space-y-3">
          <div className="text-gray-300 text-sm leading-relaxed">
            {post.body}
          </div>
          <div className="space-y-1">
            <p className="text-gray-300 text-sm">
              <span className="text-gray-400">Yazar:</span> {getUserName(post.userId)}
            </p>
          </div>
        </div>
      </div>
      <div className="flex sm:flex-row flex-col gap-4">
        <button
          className="bg-blue-900 hover:bg-blue-800 transition-all duration-300 w-full text-sm p-2 rounded-md text-white flex items-center justify-center gap-2 cursor-pointer md:text-base text-xs"
          onClick={() => handleEdit(post)}
        >
          <TbEditCircle className="w-4 h-4" /> Düzenle
        </button>
        <button
          className="bg-red-900 hover:bg-red-800 transition-all duration-300 w-full text-sm p-2 rounded-md text-white flex items-center justify-center gap-2 cursor-pointer md:text-base text-xs"
          onClick={() => handleDelete(post)}
        >
          <IoMdTrash className="w-4 h-4" /> Sil
        </button>
      </div>
    </div>
  );
};

export default Card;
