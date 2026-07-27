export type Student = {
  createdAt: string;
  email: string;
  id: number;
  name: string;
  role: 'student';
  updatedAt: string;
};

export type StudentInput = {
  email: string;
  name: string;
  password: string;
};

export type StudentUpdateInput = Omit<StudentInput, 'password'> & {
  password?: string;
};
