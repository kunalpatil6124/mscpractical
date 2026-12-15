import socket
import threading

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def handle_client(conn, addr):
    """Echo messages for one client in a dedicated thread."""
    print(f"Connected by {addr}")
    try:
        with conn:
            while True:
                data = conn.recv(BUFFER_SIZE)
                if not data:
                    break

                conn.sendall(data)
                if data.strip().lower() == b"exit":
                    break
    except OSError as error:
        print(f"Connection error with {addr}: {error}")
    finally:
        print(f"Disconnected: {addr}")


def main():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as server:
        server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        server.bind((HOST, PORT))
        server.listen()
        print(f"TCP concurrent echo server listening on {HOST}:{PORT}")

        while True:
            conn, addr = server.accept()
            thread = threading.Thread(
                target=handle_client,
                args=(conn, addr),
                daemon=True,
            )
            thread.start()


if __name__ == "__main__":
    main()
