from __future__ import annotations

import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = 5000
URL = f"http://{HOST}:{PORT}"


class BrasilHandler(SimpleHTTPRequestHandler):
    """Servidor local que entrega os arquivos HTML, CSS, JavaScript e JSON."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def log_message(self, format_string: str, *args) -> None:
        # Mantém o terminal limpo durante a navegação.
        return


def abrir_navegador() -> None:
    """Abre a página inicial no navegador padrão."""
    webbrowser.open_new_tab(URL)


def main() -> None:
    print("=" * 72)
    print(" BRASIL EM TRANSFORMAÇÃO — MAPAS HISTÓRICOS DE 1500 AO PRESENTE")
    print(f" Endereço local: {URL}")
    print(" O navegador será aberto automaticamente.")
    print(" Para encerrar, volte a esta janela e pressione Ctrl+C.")
    print("=" * 72)

    try:
        servidor = ThreadingHTTPServer((HOST, PORT), BrasilHandler)
    except OSError as exc:
        print(f"Não foi possível iniciar o servidor na porta {PORT}: {exc}")
        print("Feche outro programa que esteja usando essa porta ou altere PORT no app.py.")
        input("Pressione ENTER para sair...")
        return

    threading.Timer(1.0, abrir_navegador).start()
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nEncerrando o programa...")
    finally:
        servidor.server_close()


if __name__ == "__main__":
    main()
