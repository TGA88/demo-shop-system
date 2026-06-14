import './button.css';

export interface ButtonProps {
  label: string;
  onClick?: () => void;
}

export const Button = ({ label, onClick }: ButtonProps): JSX.Element => (
  <button className="shop-btn" onClick={onClick}>{label}</button>
);
