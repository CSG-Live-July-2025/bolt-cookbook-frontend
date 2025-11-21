export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface Recipe {
  id: number;
  title: string;
  chef: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}
