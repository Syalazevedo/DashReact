import "./formularioEvento.css";
import { CampoFormulario } from "../CampoFormulario/index.jsx";
import { CampoEntrada } from "../CampoEntrada/index.jsx";
import { TituloFormulario } from "../TituloFormulario/index.jsx";
import { Label } from "../Label";
import { Botao } from "../Botao/index.jsx";
import { ListaSuspensa } from "../ListaSuspensa/index";

export function FormularioDeEvento() {
  return (
    <form className="form-evento">
      <TituloFormulario>Preencha para criar um evento:</TituloFormulario>

      <div className="Campos">
        <CampoFormulario>
          <Label htmlFor="nome">Qual o nome do evento? </Label>
          <CampoEntrada type="text" id="nome" />
        </CampoFormulario>

        <CampoFormulario>
          <Label htmlFor="dataEvento ">Data Evento: </Label>
          <CampoEntrada type="date" id="eve" name="dataEvento" />
        </CampoFormulario>

        <CampoFormulario>
          <Label htmlFor="dataEvento ">Tema do Evento: </Label>
          <CampoEntrada type="text" id="nome" />
          <ListaSuspensa />
        </CampoFormulario>
      </div>

      <div className="acoes">
        <Botao>Criar Evento </Botao>
      </div>
    </form>
  );
}
