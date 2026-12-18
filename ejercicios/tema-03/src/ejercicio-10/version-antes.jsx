// Version de partida (con el problema). No se usa en la app: es solo referencia.
//
// import { useEffect, useState } from "react";
//
// function Total({ precios }) {
//   const [total, setTotal] = useState(0);
//
//   useEffect(() => {
//     setTotal(precios.reduce((suma, p) => suma + p, 0));
//   }, [precios]);
//
//   return <p>Total: {total} EUR</p>;
// }
//
// Problemas: total es estado redundante (se puede calcular desde precios),
// y el efecto obliga a un render con el total viejo y otro con el nuevo.
