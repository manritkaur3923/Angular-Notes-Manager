export interface Note {
  title: string;
  desc: string;
  tag: 'WORK' | 'PERSONAL';
  fav: boolean;
}
