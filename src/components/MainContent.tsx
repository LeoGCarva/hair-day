import { Main, Title } from "./css/MainContent";

export function MainContent() {
  return (
    <Main>
      <Title>
        <span>
          <h2>Sua agenda</h2>
          <p>Consulte os seus cortes de cabelo agendados por dia</p>
        </span>
        <input type="date" />
      </Title>

      <div>
        <span>
          <p>Manhã</p>
          <p>09h-12h</p>
        </span>
      </div>

      <div>
        <span>
          <p>Tarde</p>
          <p>13h-18h</p>
        </span>
      </div>

      <div>
        <span>
          <p>Noite</p>
          <p>19h-21h</p>
        </span>
      </div>
    </Main>
  );
}
