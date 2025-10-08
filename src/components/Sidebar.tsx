import { PiUserSquare } from "react-icons/pi";
import { Button } from "./Button";
import {
  Aside,
  Title,
  Date,
  Schedules,
  Client,
  DateInput,
} from "./css/Sidebar";

export function Sidebar() {
  return (
    <Aside>
      <Title>
        <p className="title">Agende um atendimento</p>
        <p className="subtitle">
          Selecione data, horário e informe o nome do cliente para criar o
          agendamento
        </p>
      </Title>

      <Date>
        <p>Data</p>
        <DateInput type="date" />
      </Date>

      <Schedules>
        <p>Horários</p>
        <span>
          <p>Manhã</p>
          <div className="buttonContainer">
            <Button>09:00</Button>
            <Button>10:00</Button>
            <Button>11:00</Button>
            <Button>12:00</Button>
          </div>
        </span>

        <span>
          <p>Tarde</p>
          <div className="buttonContainer">
            <Button>13:00</Button>
            <Button>14:00</Button>
            <Button>15:00</Button>
            <Button>16:00</Button>
            <Button>17:00</Button>
            <Button>18:00</Button>
          </div>
        </span>

        <span>
          <p>Noite</p>
          <div className="buttonContainer">
            <Button>19:00</Button>
            <Button>20:00</Button>
            <Button>21:00</Button>
          </div>
        </span>
      </Schedules>

      <Client>
        <p>Cliente</p>
        <span>
          <PiUserSquare className="icon" size={22}/>
          <input type="text" />
        </span>
      </Client>

      <button>AGENDAR</button>
    </Aside>
  );
}
