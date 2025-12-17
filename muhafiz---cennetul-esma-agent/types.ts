export enum Role {
  USER = 'user',
  MODEL = 'model',
  SYSTEM = 'system'
}

export interface Message {
  role: Role;
  text: string;
  id: string;
  isError?: boolean;
}

export interface OrderDetails {
  fullName: string;
  address: string;
  city: string;
  phone: string;
  note?: string;
}

export interface ChatState {
  isOpen: boolean;
  messages: Message[];
  isLoading: boolean;
  isOrderModalOpen: boolean;
}