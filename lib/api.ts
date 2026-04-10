const API_BASE = '/api';

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  details?: any;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface Property {
  _id: string;
  propertyId: string;
  name: string;
  address: string;
  price: number;
  description: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  imageUrl?: string;
  createdAt: string;
}

export interface Favourite {
  _id: string;
  userId: string;
  propertyId: string;
  propertyName: string;
  propertyAddress: string;
  propertyPrice: number;
  createdAt: string;
}

export interface LoginResponse {
  message: string;
  user: User;
  token: string;
}

export interface RegisterResponse {
  message: string;
  user: User;
  token: string;
}

export interface FavouritesResponse {
  favourites: Favourite[];
}

async function fetchWithAuth(url: string, options: RequestInit = {}): Promise<Response> {
  const token = localStorage.getItem('token');
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return fetch(url, {
    ...options,
    headers,
  });
}

export async function login(email: string, password: string): Promise<ApiResponse<LoginResponse>> {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    return { error: data.error || 'Login failed', details: data.details };
  }
  
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  
  return { data };
}

export async function register(email: string, password: string, name: string): Promise<ApiResponse<RegisterResponse>> {
  const response = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name }),
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    return { error: data.error || 'Registration failed', details: data.details };
  }
  
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  
  return { data };
}

export async function getFavourites(): Promise<ApiResponse<FavouritesResponse>> {
  const response = await fetchWithAuth(`${API_BASE}/favourites`);
  
  const data = await response.json();
  
  if (!response.ok) {
    return { error: data.error || 'Failed to fetch favourites' };
  }
  
  return { data };
}

export async function addFavourite(
  propertyId: string,
  propertyName: string,
  propertyAddress: string,
  propertyPrice: number
): Promise<ApiResponse<{ favourite: Favourite }>> {
  const response = await fetchWithAuth(`${API_BASE}/favourites`, {
    method: 'POST',
    body: JSON.stringify({ propertyId, propertyName, propertyAddress, propertyPrice }),
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    return { error: data.error || 'Failed to add favourite' };
  }
  
  return { data };
}

export async function removeFavourite(propertyId: string): Promise<ApiResponse<{ message: string }>> {
  const response = await fetchWithAuth(`${API_BASE}/favourites?propertyId=${encodeURIComponent(propertyId)}`, {
    method: 'DELETE',
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    return { error: data.error || 'Failed to remove favourite' };
  }
  
  return { data };
}

export function getStoredUser(): User | null {
  if (typeof window === 'undefined') return null;
  
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('token');
}

export function logout(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export interface PropertiesResponse {
  properties: Property[];
}

export interface SeedResponse {
  message: string;
  count: number;
}

export async function getProperties(): Promise<ApiResponse<PropertiesResponse>> {
  const response = await fetchWithAuth(`${API_BASE}/properties`);
  
  const data = await response.json();
  
  if (!response.ok) {
    return { error: data.error || 'Failed to fetch properties' };
  }
  
  return { data };
}

export async function seedProperties(): Promise<ApiResponse<SeedResponse>> {
  const response = await fetchWithAuth(`${API_BASE}/properties?action=seed`, {
    method: 'POST',
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    return { error: data.error || 'Failed to seed properties' };
  }
  
  return { data };
}

export async function addPropertyToFavourites(property: Property): Promise<ApiResponse<{ favourite: Favourite }>> {
  return addFavourite(
    property.propertyId,
    property.name,
    property.address,
    property.price
  );
}
