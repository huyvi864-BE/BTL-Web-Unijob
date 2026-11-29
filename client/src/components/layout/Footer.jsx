import { GraduationCap } from 'lucide-react';
import { shell } from './layout.styles.js';

export default function Footer() {
  return (
    <footer className={shell.footer} aria-label="Chân trang UniJob">
      <span>UniJob</span>
      <span>Từ giảng đường đến công việc đầu tiên.</span>
      <GraduationCap size={17} aria-hidden="true" />
    </footer>
  );
}
