import socket
import threading

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def handle_datagram(data, addr, server_socket):
    """Process one received UDP datagram in its own thread."""
    message = data.decode("utf-8", errors="replace")
    print(f"Received from {addr}: {message}")

    # Echo the original datagram to the sender.
    server_socket.sendto(data, addr)


def main():
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as server:
        server.bind((HOST, PORT))
        print(f"UDP concurrent echo server listening on {HOST}:{PORT}")

        while True:
            data, addr = server.recvfrom(BUFFER_SIZE)
            thread = threading.Thread(
                target=handle_datagram,
                args=(data, addr, server),
                daemon=True,
            )
            thread.start()


if __name__ == "__main__":
    main()
