import styled from "styled-components";

export const Aside = styled.aside`
  background-color: var(--gray-700);
  display: flex;
  justify-content: center;
  flex-direction: column;
  padding: 5rem;
  gap: 1.5rem;
  border-radius: 12px;
  height: 97vh;

  color: var(--gray-200);
  font: var(--title-md);
`;

export const Title = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  .title {
    color: var(--gray-100);
    font: var(--title-lg);
  }

  .subtitle {
    color: var(--gray-300);
    font: var(--text-sm);
  }
`;

export const DateInput = styled.input`
  font: var(--text-md);
  padding: 0.7rem;
  background: none;
  border: 1px solid var(--gray-500);
  border-radius: 8px;
  color: var(--gray-200);

  &:focus {
    outline: none;
    border-color: var(--yellow-dark);
  }
`;

export const Date = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Schedules = styled.div`
  margin: 0.5rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  span {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    p {
      font: var(--text-sm);
      color: var(--gray-300);
    }
  }

  .buttonContainer {
    display: flex;
    gap: 0.5rem;
  }
`;

export const Client = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  span {
    display: flex;
    align-items: center;
    position: relative;

    .icon {
      position: absolute;
      left: 0.5rem;
      color: var(--yellow);
    }

    input {
      width: 100%;
      font: var(--text-md);
      color: var(--gray-200);
      padding: 0.5rem;
      padding-left: 2.2rem;
      background: none;
      border: 1px solid var(--gray-500);
      border-radius: 8px;

      &:focus {
        outline: none;
        border-color: var(--yellow-dark);
      }
    }
  }
`;
