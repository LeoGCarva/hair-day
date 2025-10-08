import styled from "styled-components";
import { type ReactNode } from "react";

const ButtonStyle = styled.button`
  cursor: pointer;
  padding: 0.5rem 1rem;
  color: var(--gray-200);
  background-color: var(--gray-600);
  border: 1px solid var(--gray-500);
  border-radius: 8px;
  font: var(--text-md);

  &:hover {
    background-color: var(--gray-500);
  }
`;

interface ChildrenType {
  children: ReactNode;
}

export function Button({ children }: ChildrenType) {
  return <ButtonStyle>{children}</ButtonStyle>;
}
