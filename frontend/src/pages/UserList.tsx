import Breadcrumb from '../components/Breadcrumb/Breadcrumb';
import type { User, CreateUserData } from '../types/index';
import DeleteModal from '../components/Users/DeleteModal';
import Modal from '../components/Users/Modal';
import { apiService } from '../services/api';
import { useState, useEffect } from 'react';
import { BiUserPlus } from 'react-icons/bi';
import Card from '../components/Users/Card';

const UserList = ({text, setText}: {text: string | null, setText: (text: string | null) => void}) => {
  const [isDeleteModalClosing, setIsDeleteModalClosing] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [usersOriginal, setUsersOriginal] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState<CreateUserData>({
    name: '',
    username: '',
    email: '',
    phone: '',
    website: '',
    address: {
      street: '',
      suite: '',
      city: '',
      zipcode: '',
      geo: {
        lat: '',
        lng: ''
      }
    },
    company: {
      name: '',
      catchPhrase: '',
      bs: ''
    }
  });

  const filter = () => {
    if(text && usersOriginal.length > 0) {
      const filteredUsers = usersOriginal.filter(user => user.name.toLowerCase().includes(text.toLowerCase()));
      setUsers(filteredUsers);
    } else {
      setUsers(usersOriginal);
    }
  }

  useEffect(() => {
    filter();
  }, [text, usersOriginal]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await apiService.getUsers();
      setUsers(data);
      setUsersOriginal(data);
      setError(null);
    } catch (err) {
      setError('Kullanıcılar yüklenirken hata oluştu');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await apiService.updateUser(editingUser.id, formData);
      } else {
        await apiService.createUser(formData);
      }
      await fetchUsers();
      resetForm();
    } catch (err) {
      setError('İşlem sırasında hata oluştu');
      console.error(err);
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      website: user.website,
      address: user.address,
      company: user.company,
    });
    setShowModal(true);
  };

  const handleDelete = (user: User) => {
    setUserToDelete(user);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!userToDelete) return;
    
    try {
      await apiService.deleteUser(userToDelete.id);
      await fetchUsers();
      closeDeleteModal();
    } catch (err) {
      setError('Kullanıcı silinirken hata oluştu');
      console.error(err);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      username: '',
      email: '',
      phone: '',
      website: '',
      address: {
        street: '',
        suite: '',
        city: '',
        zipcode: '',
        geo: {
          lat: '',
          lng: ''
        }
      },
      company: {
        name: '',
        catchPhrase: '',
        bs: ''
      }
    });
    setEditingUser(null);
    setShowModal(false);
    setIsModalClosing(false);
  };

  const closeModal = () => {
    setIsModalClosing(true);
    setTimeout(() => {
      setShowModal(false);
      setIsModalClosing(false);
      setFormData({
        name: '',
        username: '',
        email: '',
        phone: '',
        website: '',
        address: {
          street: '',
          suite: '',
          city: '',
          zipcode: '',
          geo: {
            lat: '',
            lng: ''
          }
        },
        company: {
          name: '',
          catchPhrase: '',
          bs: ''
        }
      });
      setEditingUser(null);
    }, 300); 
  };

  const closeDeleteModal = () => {
    setIsDeleteModalClosing(true);
    setTimeout(() => {
      setShowDeleteModal(false);
      setIsDeleteModalClosing(false);
      setUserToDelete(null);
    }, 300);  
  };

  const openCreateModal = () => {
    setEditingUser(null);
    setFormData({
      name: '',
      username: '',
      email: '',
      phone: '',
      website: '',
      address: {
        street: '',
        suite: '',
        city: '',
        zipcode: '',
        geo: {
          lat: '',
          lng: ''
        }
      },
      company: {
        name: '',
        catchPhrase: '',
        bs: ''
      }
    });
    setShowModal(true);
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <section className="w-full bg-[rgb(26,26,26)] flex items-center flex-col gap-8 min-h-screen pb-8">
      <Breadcrumb title="Kullanıcılar" breadcrumb={[{ label: 'Kullanıcılar', path: '' }]} image="/bg.jpg" />


      {error && <div className="error">{error}</div>}

      <Modal
        showModal={showModal}
        isModalClosing={isModalClosing}
        editingUser={editingUser}
        formData={formData}
        setFormData={setFormData}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />

      <DeleteModal
        showModal={showDeleteModal}
        isModalClosing={isDeleteModalClosing}
        user={userToDelete}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />

      <div className="container flex flex-col gap-4">
        <input type="text" placeholder="Filtrele" className="w-full p-2 rounded-md border border-gray-500 text-white bg-transparent" value={text || ''} onChange={(e) => setText(e.target.value || null)} />
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4">
          {users.map((user, index) => (
            <div key={index} className="fadeInUp" style={{ animationDelay: `${(index * 0.2)}s` }}>
            <Card user={user} handleEdit={handleEdit} handleDelete={handleDelete} />
            </div>
          ))}
          <button className="border-2 border-gray-500 hover:border-white transition-all duration-300 border-dashed w-full h-full rounded-md text-white flex items-center justify-center gap-2 cursor-pointer fadeInUp" style={{ animationDelay: `${(users.length * 0.2)}s` }} onClick={openCreateModal}>
            <BiUserPlus className="w-4 h-4" /> Yeni Kullanıcı
          </button>
        </div>
      </div>
    </section>
  );
};

export default UserList;
