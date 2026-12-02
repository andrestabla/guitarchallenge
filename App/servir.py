#!/usr/bin/env python3
"""Sirve la aplicación en http://localhost:5173 sin caché, para que los cambios se vean al recargar.
El micrófono del navegador solo funciona en localhost o con HTTPS."""
import http.server, os, sys

class Manejador(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
    def log_message(self, *a):
        pass

if __name__ == '__main__':
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    puerto = int(sys.argv[1]) if len(sys.argv) > 1 else 5173
    print(f'Guitar Challenge en http://localhost:{puerto}')
    http.server.ThreadingHTTPServer(('127.0.0.1', puerto), Manejador).serve_forever()
