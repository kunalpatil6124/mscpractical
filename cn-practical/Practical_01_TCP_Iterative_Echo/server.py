import socket

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def main():
    # Create a TCP socket.
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as server:
        # Allow the address to be reused when the server is restarted.
        server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        server.bind((HOST, PORT))
        server.listen()

        print(f"TCP iterative echo server listening on {HOST}:{PORT}")

        # Iterative server: serve one client at a time, then accept the next.
        while True:
            conn, addr = server.accept()
            print(f"Connected by {addr}")

            with conn:
                while True:
                    data = conn.recv(BUFFER_SIZE)
                    if not data:
                        break

                    # Echo the exact bytes received from the client.
                    conn.sendall(data)

                    if data.strip().lower() == b"exit":
                        break

            print(f"Disconnected: {addr}")


if __name__ == "__main__":
    main()
