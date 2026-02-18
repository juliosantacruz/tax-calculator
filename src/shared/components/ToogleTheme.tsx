import styled from "styled-components";

const ToggleButton = styled.button`
  background: ${({ theme }) => theme.colors.surface};
  border: none;
  box-shadow: ${({ theme }) => theme.shadows.main};
  color: ${({ theme }) => theme.colors.text};
  border-radius: 5px;
  padding: 5px 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.1rem;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: white;
  }
`;

interface Props {
  isDark: boolean;
  toggle: () => void;
}

const ThemeToggle = ({ isDark, toggle }: Props) => {
  return (
    <ToggleButton onClick={toggle}>
      {isDark ? "🌙" : "☀️"}
      {/* <span>{isDark ? "Dark Mode" : "Light Mode"}</span> */}
    </ToggleButton>
  );
};

export default ThemeToggle;