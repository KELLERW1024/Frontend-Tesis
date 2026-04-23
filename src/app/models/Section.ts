export interface Section {
  id: number;
  title: string;
  sub_title: string | null;
  description: string | null;
  order: number;
  progress: any,
  questions: any[]; // luego puedes tiparlo mejor
}