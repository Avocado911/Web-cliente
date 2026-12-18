// componente presentacional: solo props y eventos
export default function Carta({ emoji, bocaArriba, resuelta, onClick }) {
  return (
    <button className={`carta ${bocaArriba ? "arriba" : ""} ${resuelta ? "resuelta" : ""}`} onClick={onClick}>
      {bocaArriba ? emoji : "?"}
    </button>
  );
}
