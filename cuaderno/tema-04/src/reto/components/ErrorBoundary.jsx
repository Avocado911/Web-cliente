import { Component } from "react";

// reto extra: si algun componente hijo revienta al renderizar, se muestra un aviso en vez de la pantalla en blanco
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <p role="alert" className="error">Algo ha fallado al pintar esta parte de la app.</p>;
    }
    return this.props.children;
  }
}
