import type { Post } from '@/types/post';
import type { Teacher } from '@/types/teacher';
import type { Student } from '@/types/student';

export type RootStackParamList = {
  Home: undefined;
  PostDetails: { id: string };
  TeacherLogin: undefined;
  TeacherPostManagement: undefined;
  TeacherPostEditor: { post: Post };
  TeacherPostCreate: undefined;
  TeacherManagement: undefined;
  TeacherEditor: { teacher?: Teacher };
  StudentManagement: undefined;
  StudentEditor: { student?: Student };
};
