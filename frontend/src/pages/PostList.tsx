import type { Post, User, CreatePostData } from '../types/index';
import Breadcrumb from '../components/Breadcrumb/Breadcrumb';
import DeleteModal from '../components/Posts/DeleteModal';
import Modal from '../components/Posts/Modal';
import { apiService } from '../services/api';
import Card from '../components/Posts/Card';
import { useState, useEffect } from 'react';
import { BiPlus } from 'react-icons/bi';

const PostList = ({text, setText}: {text: string | null, setText: (text: string | null) => void}) => {
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [isDeleteModalClosing, setIsDeleteModalClosing] = useState(false);
  const [postToDelete, setPostToDelete] = useState<Post | null>(null);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [postsOriginal, setPostsOriginal] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  
  const [formData, setFormData] = useState<CreatePostData>({
    userId: 1,
    title: '',
    body: '',
  });

  const filter = () => {
    if(text && postsOriginal.length > 0) {
      let posts: Post[] = [];
      postsOriginal.forEach(post => {
        if(post.title.toLowerCase().includes(text.toLowerCase())) {
          posts.push(post);
        }
        else if(post.body.toLowerCase().includes(text.toLowerCase())) {
          posts.push(post);
        }
      });
      setPosts(posts);
    } else {
      setPosts(postsOriginal);
    }
  };

  useEffect(() => {
    filter();
  }, [text, postsOriginal]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [postsData, usersData] = await Promise.all([
        apiService.getPosts(),
        apiService.getUsers(),
      ]);
      setPosts(postsData);
      setUsers(usersData);
      setPostsOriginal(postsData);
      setError(null);
    } catch (err) {
      setError('Veriler yüklenirken hata oluştu');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPosts = async (userId?: number) => {
    try {
      const data = await apiService.getPosts(userId);
      setPosts(data);
      setPostsOriginal(data);
      setError(null);
    } catch (err) {
      setError('Postlar yüklenirken hata oluştu');
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingPost) {
        await apiService.updatePost(editingPost.id, formData);
      } else {
        await apiService.createPost(formData);
      }
      await fetchPosts(selectedUserId || undefined);
      closeModal();
    } catch (err) {
      setError('İşlem sırasında hata oluştu');
      console.error(err);
    }
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setFormData({
      userId: post.userId,
      title: post.title,
      body: post.body,
    });
    setShowModal(true);
  };

  const handleDelete = (post: Post) => {
    setPostToDelete(post);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!postToDelete) return;
    
    try {
      await apiService.deletePost(postToDelete.id);
      await fetchPosts(selectedUserId || undefined);
      closeDeleteModal();
    } catch (err) {
      setError('Post silinirken hata oluştu');
      console.error(err);
    }
  };

  const closeModal = () => {
    setIsModalClosing(true);
    setTimeout(() => {
      setShowModal(false);
      setIsModalClosing(false);
      setFormData({ userId: 1, title: '', body: '' });
      setEditingPost(null);
    }, 300); 
  };

  const closeDeleteModal = () => {
    setIsDeleteModalClosing(true);
    setTimeout(() => {
      setShowDeleteModal(false);
      setIsDeleteModalClosing(false);
      setPostToDelete(null);
    }, 300);  
  };

  const openCreateModal = () => {
    setEditingPost(null);
    setFormData({ userId: 1, title: '', body: '' });
    setShowModal(true);
  };

  const handleUserFilter = (userId: number | null) => {
    setSelectedUserId(userId);
    fetchPosts(userId || undefined);
  };

  const getUserName = (userId: number) => {
    const user = users.find(u => u.id === userId);
    return user ? user.name : `Kullanıcı ${userId}`;
  };

  if (loading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <section className="w-full bg-[rgb(26,26,26)] flex items-center flex-col gap-8 min-h-screen pb-9">
      <Breadcrumb title="Paylaşımlar" breadcrumb={[{ label: 'Paylaşımlar', path: '' }]} image="/bg.jpg" />

      {error && <div className="error">{error}</div>}

      <Modal
        showModal={showModal}
        isModalClosing={isModalClosing}
        editingPost={editingPost}
        formData={formData}
        setFormData={setFormData}
        users={users}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />

      <DeleteModal
        showModal={showDeleteModal}
        isModalClosing={isDeleteModalClosing}
        post={postToDelete}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
      />

      <div className="container flex flex-col gap-6">
        <input type="text" placeholder="Filtrele" className="w-full p-2 rounded-md border border-gray-500 text-white bg-transparent" value={text || ''} onChange={(e) => setText(e.target.value || null)} />
        <div className="filters">
          <h3 className="text-white text-lg font-semibold mb-4">Filtrele:</h3>
          <div className="flex flex-wrap gap-2">
            <button 
              className={`px-4 py-2 rounded-md transition-colors duration-300 font-medium ${
                selectedUserId === null 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
              }`}
              onClick={() => handleUserFilter(null)}
            >
              Tümü
            </button>
            {users.map(user => (
              <button 
                key={user.id}
                className={`px-4 py-2 rounded-md transition-colors duration-300 font-medium ${
                  selectedUserId === user.id 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                }`}
                onClick={() => handleUserFilter(user.id)}
              >
                {user.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4">
          {posts.map((post, index) => (
            <div key={post.id} className="fadeInUp" style={{ animationDelay: `${(index * 0.2)}s` }}>
              <Card 
                post={post} 
                handleEdit={handleEdit} 
                handleDelete={handleDelete}
                getUserName={getUserName}
              />
            </div>
          ))}
          <button 
            className="border-2 border-gray-500 hover:border-white transition-all duration-300 border-dashed w-full h-full rounded-md text-white flex items-center justify-center gap-2 cursor-pointer fadeInUp" 
            style={{ animationDelay: `${(posts.length * 0.2)}s` }} 
            onClick={openCreateModal}
          >
            <BiPlus className="w-4 h-4" /> Yeni Post
          </button>
        </div>
      </div>
    </section>
  );
};

export default PostList;
