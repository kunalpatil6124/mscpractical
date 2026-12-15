import socket
from datetime import datetime

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def main():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as server:
        server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        server.bind((HOST, PORT))
        server.listen()
        print(f"TCP date-time server listening on {HOST}:{PORT}")

        # Serve clients one at a time; the server remains available for later requests.
        while True:
            conn, addr = server.accept()
            with conn:
                request = conn.recv(BUFFER_SIZE)
                if not request:
                    continue

                current_time = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                print(f"Date-time requested by {addr}: {request.decode('utf-8', errors='replace')}")
                conn.sendall(current_time.encode("utf-8"))


if __name__ == "__main__":
    main()
