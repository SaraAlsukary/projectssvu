export interface ServiceCard {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Message {
  id: number;
  text: string;
  sender: 'support' | 'student';
}