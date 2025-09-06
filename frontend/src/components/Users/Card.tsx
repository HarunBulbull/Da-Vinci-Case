import { LuMail, LuCircleUser, LuPhone, LuGlobe, LuMapPin, LuBuilding } from "react-icons/lu";
import { TbEditCircle } from "react-icons/tb";
import type { User } from '../../types/index';
import { IoMdTrash } from "react-icons/io";
import { BiUser } from 'react-icons/bi';

const Card = ({ user, handleEdit, handleDelete }: { user: User, handleEdit: (user: User) => void, handleDelete: (user: User) => void }) => {

  return (
    <div key={user.id} className="flex h-full flex-col justify-between gap-4 bg-[rgb(39,39,39)] p-4 rounded-md">
      <div className="flex sm:flex-row flex-col items-center justify-center gap-4">
        <div className="bg-gray-500 w-15 h-15 p-4 rounded-full">
          <BiUser className="w-full h-full text-white" />
        </div>
        <div className="flex flex-col sm:items-start items-center justify-center w-full">
          <h3 className="text-white font-bold md:text-base text-sm">{user.name}</h3>
          <div className="w-full h-[1px] bg-gray-500 mb-1 hidden sm:block"></div>
          <p className="text-white md:text-base text-sm flex items-center gap-2"><LuCircleUser className="w-4 h-4" /> {user.username}</p>
          <p className="text-white md:text-base text-sm flex items-center gap-2"><LuMail className="w-4 h-4" /> {user.email}</p>
          <p className="text-white md:text-base text-sm flex items-center gap-2"><LuPhone className="w-4 h-4" /> {user.phone}</p>
          <p className="text-white md:text-base text-sm flex items-center gap-2"><LuGlobe className="w-4 h-4" /> {user.website}</p>
          <p className="text-white md:text-base text-sm flex items-center gap-2"><LuMapPin className="w-4 h-4" /> {user.address.street}, {user.address.suite}, {user.address.city}</p>
          <p className="text-white md:text-base text-sm flex items-center gap-2"><LuBuilding className="w-4 h-4" /> {user.company.name}</p>
        </div>
      </div>
      <div className="flex sm:flex-row flex-col gap-4">
        <button
          className="bg-blue-900 hover:bg-blue-800 transition-all duration-300 w-full text-sm p-2 rounded-md text-white flex items-center justify-center gap-2 cursor-pointer md:text-base text-xs"
          onClick={() => handleEdit(user)}
        >
          <TbEditCircle className="w-4 h-4" /> Düzenle
        </button>
        <button
          className="bg-red-900 hover:bg-red-800 transition-all duration-300 w-full text-sm p-2 rounded-md text-white flex items-center justify-center gap-2 cursor-pointer md:text-base text-xs"
          onClick={() => handleDelete(user)}
        >
          <IoMdTrash className="w-4 h-4" /> Sil
        </button>
      </div>
    </div>

  );
};

export default Card;
