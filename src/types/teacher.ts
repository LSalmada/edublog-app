export type Teacher = {
  createdAt: string;
  email: string;
  id: number;
  name: string;
  role: 'teacher';
  updatedAt: string;
};

export type TeacherInput = {
  email: string;
  name: string;
  password: string;
};

export type TeacherUpdateInput = Omit<TeacherInput, 'password'> & {
  password?: string;
};
