# Website Perangkat Ajar Matematika Berbudaya (SD) - batik sogan
# Jalankan: python app.py
# Laptop : http://localhost:8000
# HP     : alamat "Dari HP" yang tercetak di terminal (WiFi harus sama)
import mimetypes
import os
import socket
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = 8000
FOLDER = os.path.dirname(os.path.abspath(__file__))

mimetypes.add_type("image/svg+xml", ".svg")


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def ip_lokal():
    """Cari alamat IP laptop di jaringan WiFi/LAN."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("8.8.8.8", 80))  # tidak mengirim data, hanya mencari jalur jaringan
        return s.getsockname()[0]
    except OSError:
        return None
    finally:
        s.close()


if __name__ == "__main__":
    for nama in ("index.html", "batik.svg"):
        if not os.path.exists(os.path.join(FOLDER, nama)):
            raise SystemExit(f"File {nama} tidak ditemukan. Taruh satu folder dengan app.py.")

    handler = partial(Handler, directory=FOLDER)
    server = ThreadingHTTPServer(("0.0.0.0", PORT), handler)

    print(f"Dari laptop : http://localhost:{PORT}")
    ip = ip_lokal()
    if ip:
        print(f"Dari HP     : http://{ip}:{PORT}  (WiFi sama dengan laptop)")
    print("Tekan Ctrl+C untuk berhenti.")

    webbrowser.open(f"http://localhost:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer dihentikan.")