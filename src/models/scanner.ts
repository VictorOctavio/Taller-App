export interface Scanner {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive';
}