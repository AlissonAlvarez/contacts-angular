export interface Contact {
  id: number;
  name: string;
  lastname: string;
  email: string;
  phones: string[];
  createdAt?: string;
}

export type ContactFormMode = 'create' | 'edit';