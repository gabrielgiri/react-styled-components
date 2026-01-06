import styled from "styled-components";

/* 🔹 Props (transient prop) */
type BoxProps = {
  $entrar?: boolean;
};

/* 🧱 Base común */
const BaseBox = styled.div`
  width: 220px;
  height: 140px;
  padding: 16px;

  display: flex;
  align-items: center;
  justify-content: center;

  font-weight: 600;
  font-size: 1.1rem;
  text-align: center;

  border-radius: 16px;
  transition: all 0.3s ease;
  cursor: pointer;
`;

/* 🔵 Box 1 — Card moderna / animada */
export const MyBox = styled(BaseBox)<BoxProps>`
  background: ${({ $entrar }) => ($entrar ? "#3b82f6" : "#ef4444")};
  color: #0f172a;

  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.4);

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.25);
  }
`;

/* 🟧 Box 2 — CTA con icono */
export const MyBox2 = styled(BaseBox)`
  background: #f97316;
  color: #fff;

  border-radius: 8px;
  text-transform: uppercase;
  letter-spacing: 1px;

  flex-direction: column;
  gap: 8px;

  box-shadow: 0 8px 0 #c2410c;

  &:hover {
    transform: translateY(4px);
    box-shadow: 0 4px 0 #c2410c;
  }

  svg {
    font-size: 28px;
  }
`;

/* 🟣 Box 3 — Imagen de fondo */
export const MyBox3 = styled(BaseBox)`
  position: relative;
  overflow: hidden;
  color: #fff;

  background-image: url("https://images.unsplash.com/photo-1518770660439-4636190af475");
  background-size: cover;
  background-position: center;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.35);
  }

  & > * {
    position: relative;
    z-index: 1;
  }

  &:hover {
    transform: scale(1.05);
  }
`;
