import type { User, Post, CreateUserData, UpdateUserData, CreatePostData, UpdatePostData } from '../types/index';

const API_BASE_URL = 'https://caseapi.harunbulbul.com';

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  //
  // USERS
  //

  async getUsers(): Promise<User[]> {
    return this.request<User[]>('/users');
  }

  async getUser(id: number): Promise<User> {
    return this.request<User>(`/users/${id}`);
  }

  async createUser(userData: CreateUserData): Promise<User> {
    return this.request<User>('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async updateUser(id: number, userData: UpdateUserData): Promise<User> {
    return this.request<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async deleteUser(id: number): Promise<{ deleted: boolean }> {
    return this.request<{ deleted: boolean }>(`/users/${id}`, {
      method: 'DELETE',
    });
  }


  //
  // POSTS
  //

  async getPosts(userId?: number): Promise<Post[]> {
    const endpoint = userId ? `/posts?userId=${userId}` : '/posts';
    return this.request<Post[]>(endpoint);
  }

  async getPost(id: number): Promise<Post> {
    return this.request<Post>(`/posts/${id}`);
  }

  async createPost(postData: CreatePostData): Promise<Post> {
    return this.request<Post>('/posts', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  }

  async updatePost(id: number, postData: UpdatePostData): Promise<Post> {
    return this.request<Post>(`/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(postData),
    });
  }

  async deletePost(id: number): Promise<{ deleted: boolean }> {
    return this.request<{ deleted: boolean }>(`/posts/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();
