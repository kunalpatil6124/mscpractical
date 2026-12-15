import socket
import threading

HOST = "127.0.0.1"
PORT = 65432

clients = set()
clients_lock = threading.Lock()
broadcast_lock = threading.Lock()


def remove_client(client_socket):
    with clients_lock:
        clients.discard(client_socket)
    try:
        client_socket.shutdown(socket.SHUT_RDWR)
    except OSError:
        pass
    try:
        client_socket.close()
    except OSError:
        pass


def broadcast_message(message, sender_socket):
    """Send a newline-terminated message to every client except its sender."""
    payload = (message + "\n").encode("utf-8")

    # Serialize broadcasts so messages from different handler threads do not
    # interleave when they are sent to the same client.
    with broadcast_lock:
        with clients_lock:
            recipients = list(clients)

        for client in recipients:
            if client is sender_socket:
                continue
            try:
                client.sendall(payload)
            except OSError:
                remove_client(client)


def handle_client(client_socket, client_address):
    print(f"New connection: {client_address}")
    reader = client_socket.makefile("r", encoding="utf-8", newline="\n")

    try:
        # Newline framing ensures that one chat message is read at a time.
        for line in reader:
            message = line.rstrip("\r\n")
            if message.lower() == "/quit":
                break
            if not message:
                continue

            print(f"{client_address} says: {message}")
            broadcast_message(f"{client_address} says: {message}", client_socket)

    except (ConnectionError, OSError, UnicodeError) as error:
        print(f"Client {client_address} disconnected with error: {error}")
    finally:
        reader.close()
        remove_client(client_socket)
        print(f"Connection closed: {client_address}")


def main():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as server:
        server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        server.bind((HOST, PORT))
        server.listen()
        print(f"Chat server listening on {HOST}:{PORT}")

        while True:
            client_socket, client_address = server.accept()
            with clients_lock:
                clients.add(client_socket)

            thread = threading.Thread(
                target=handle_client,
                args=(client_socket, client_address),
                daemon=True,
            )
            thread.start()


if __name__ == "__main__":
    main()
