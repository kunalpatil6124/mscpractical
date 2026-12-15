
## Practical_01_TCP_Iterative_Echo/server.py

```python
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
```

## Practical_01_TCP_Iterative_Echo/client.py

```python
import socket

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def main():
    try:
        with socket.create_connection((HOST, PORT)) as client:
            print(f"Connected to TCP echo server at {HOST}:{PORT}")

            while True:
                message = input("Enter a message (type 'exit' to quit): ").strip()
                if not message:
                    print("Please enter a non-empty message.")
                    continue

                client.sendall(message.encode("utf-8"))
                response = client.recv(BUFFER_SIZE)

                if not response:
                    print("The server closed the connection.")
                    break

                print("Echo from server:", response.decode("utf-8"))

                if message.lower() == "exit":
                    break

    except ConnectionRefusedError:
        print("Could not connect. Start server.py first.")
    except OSError as error:
        print(f"Network error: {error}")


if __name__ == "__main__":
    main()
```

## Practical_02_UDP_Iterative_Echo/server.py

```python
import socket

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def main():
    # UDP server: no listen() or accept() is needed.
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as server:
        server.bind((HOST, PORT))
        print(f"UDP iterative echo server listening on {HOST}:{PORT}")

        while True:
            data, addr = server.recvfrom(BUFFER_SIZE)
            print(f"Received from {addr}: {data.decode('utf-8', errors='replace')}")

            # Echo the datagram back to the sender.
            server.sendto(data, addr)


if __name__ == "__main__":
    main()
```

## Practical_02_UDP_Iterative_Echo/client.py

```python
import socket

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def main():
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as client:
        client.settimeout(5)  # Avoid waiting forever if the server is not running.
        print(f"Sending messages to UDP echo server at {HOST}:{PORT}")

        while True:
            message = input("Enter a message (type 'exit' to quit): ").strip()
            if not message:
                print("Please enter a non-empty message.")
                continue

            client.sendto(message.encode("utf-8"), (HOST, PORT))

            try:
                data, server_addr = client.recvfrom(BUFFER_SIZE)
            except socket.timeout:
                print("No response received. Check that the UDP server is running.")
                break

            print(f"Echo from {server_addr}: {data.decode('utf-8')}")
            if message.lower() == "exit":
                break


if __name__ == "__main__":
    main()
```

## Practical_03_TCP_Concurrent_Echo/server.py

```python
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
```

## Practical_03_TCP_Concurrent_Echo/client.py

```python
import socket

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def main():
    try:
        with socket.create_connection((HOST, PORT)) as client:
            print(f"Connected to TCP concurrent echo server at {HOST}:{PORT}")

            while True:
                message = input("Enter a message (type 'exit' to quit): ").strip()
                if not message:
                    print("Please enter a non-empty message.")
                    continue

                client.sendall(message.encode("utf-8"))
                response = client.recv(BUFFER_SIZE)
                if not response:
                    print("The server closed the connection.")
                    break

                print("Echo from server:", response.decode("utf-8"))
                if message.lower() == "exit":
                    break

    except ConnectionRefusedError:
        print("Could not connect. Start server.py first.")
    except OSError as error:
        print(f"Network error: {error}")


if __name__ == "__main__":
    main()
```

## Practical_04_UDP_Concurrent_Echo/server.py

```python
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
```

## Practical_04_UDP_Concurrent_Echo/client.py

```python
import socket

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def main():
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as client:
        client.settimeout(5)
        print(f"Sending messages to UDP concurrent echo server at {HOST}:{PORT}")

        while True:
            message = input("Enter a message (type 'exit' to quit): ").strip()
            if not message:
                print("Please enter a non-empty message.")
                continue

            client.sendto(message.encode("utf-8"), (HOST, PORT))
            try:
                data, server_addr = client.recvfrom(BUFFER_SIZE)
            except socket.timeout:
                print("No response received. Check that the UDP server is running.")
                break

            print(f"Echo from {server_addr}: {data.decode('utf-8')}")
            if message.lower() == "exit":
                break


if __name__ == "__main__":
    main()
```

## Practical_05_TCP_Chat/server.py

```python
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
```

## Practical_05_TCP_Chat/client.py

```python
import socket
import threading

HOST = "127.0.0.1"
PORT = 65432


def receive_messages(client_socket):
    reader = client_socket.makefile("r", encoding="utf-8", newline="\n")
    try:
        for line in reader:
            print("\n" + line.rstrip("\r\n"))
            print("> ", end="", flush=True)
    except (ConnectionError, OSError, UnicodeError):
        pass
    finally:
        reader.close()
        print("\nDisconnected from chat server.")


def main():
    try:
        client_socket = socket.create_connection((HOST, PORT))
    except ConnectionRefusedError:
        print("Could not connect. Start the chat server first.")
        return
    except OSError as error:
        print(f"Network error: {error}")
        return

    print(f"Connected to chat server at {HOST}:{PORT}")
    print("Type /quit to leave the chat.")

    receive_thread = threading.Thread(
        target=receive_messages,
        args=(client_socket,),
        daemon=True,
    )
    receive_thread.start()

    try:
        while True:
            message = input("> ")
            client_socket.sendall((message + "\n").encode("utf-8"))
            if message.lower() == "/quit":
                break
    except (EOFError, KeyboardInterrupt):
        try:
            client_socket.sendall(b"/quit\n")
        except OSError:
            pass
    except OSError as error:
        print(f"Network error: {error}")
    finally:
        try:
            client_socket.shutdown(socket.SHUT_RDWR)
        except OSError:
            pass
        client_socket.close()


if __name__ == "__main__":
    main()
```

## Practical_06_TCP_DateTime/server.py

```python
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
```

## Practical_06_TCP_DateTime/client.py

```python
import socket

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def main():
    try:
        with socket.create_connection((HOST, PORT)) as client:
            client.sendall(b"DATETIME")
            data = client.recv(BUFFER_SIZE)
            if data:
                print("Current date and time from server:", data.decode("utf-8"))
            else:
                print("The server closed the connection without sending data.")
    except ConnectionRefusedError:
        print("Could not connect. Start the date-time server first.")
    except OSError as error:
        print(f"Network error: {error}")


if __name__ == "__main__":
    main()
```

## Practical_07_UDP_DateTime/server.py

```python
import socket
from datetime import datetime

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def main():
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as server:
        server.bind((HOST, PORT))
        print(f"UDP date-time server listening on {HOST}:{PORT}")

        # UDP server waits for requests and replies to each datagram.
        while True:
            request, addr = server.recvfrom(BUFFER_SIZE)
            print(f"Date-time requested by {addr}: {request.decode('utf-8', errors='replace')}")

            current_time = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            server.sendto(current_time.encode("utf-8"), addr)


if __name__ == "__main__":
    main()
```

## Practical_07_UDP_DateTime/client.py

```python
import socket

HOST = "127.0.0.1"
PORT = 9999
BUFFER_SIZE = 1024


def main():
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as client:
        client.settimeout(5)
        client.sendto(b"DATETIME", (HOST, PORT))

        try:
            data, server_addr = client.recvfrom(BUFFER_SIZE)
        except socket.timeout:
            print("No response received. Check that the UDP date-time server is running.")
            return

        print(f"Current date and time from {server_addr}: {data.decode('utf-8')}")


if __name__ == "__main__":
    main()
```

## Practical_08_TCP_File_Transfer/server.py

```python
import socket
from pathlib import Path

HOST = "127.0.0.1"
PORT = 65432
CHUNK_SIZE = 4096
SOURCE_FILE = Path("server_file.txt")


def create_sample_file_if_missing():
    """Create a small demonstration file the first time the server runs."""
    if not SOURCE_FILE.exists():
        SOURCE_FILE.write_text(
            "Hello, this is the file created by the TCP server.\n"
            "This file will be transferred to the client.\n",
            encoding="utf-8",
        )


def send_file(conn, filename):
    with open(filename, "rb") as file:
        while True:
            chunk = file.read(CHUNK_SIZE)
            if not chunk:
                break
            conn.sendall(chunk)

    # Signal end-of-file to the client while closing only the sending direction.
    conn.shutdown(socket.SHUT_WR)


def main():
    create_sample_file_if_missing()

    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as server:
        server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        server.bind((HOST, PORT))
        server.listen()
        print(f"File transfer server listening on {HOST}:{PORT}")
        print(f"File to send: {SOURCE_FILE.resolve()}")

        conn, addr = server.accept()
        with conn:
            print(f"Connected by {addr}")
            send_file(conn, SOURCE_FILE)
            print("File sent successfully.")


if __name__ == "__main__":
    main()
```

## Practical_08_TCP_File_Transfer/client.py

```python
import socket
from pathlib import Path

HOST = "127.0.0.1"
PORT = 65432
CHUNK_SIZE = 4096
OUTPUT_FILE = Path("received_server_file.txt")


def receive_file(conn, filename):
    total_bytes = 0
    with open(filename, "wb") as file:
        while True:
            chunk = conn.recv(CHUNK_SIZE)
            if not chunk:
                break
            file.write(chunk)
            total_bytes += len(chunk)
    return total_bytes


def main():
    try:
        with socket.create_connection((HOST, PORT)) as client:
            print(f"Connected to file transfer server at {HOST}:{PORT}")
            total_bytes = receive_file(client, OUTPUT_FILE)
            print(f"File received successfully: {OUTPUT_FILE.resolve()}")
            print(f"Total bytes received: {total_bytes}")
    except ConnectionRefusedError:
        print("Could not connect. Start the file transfer server first.")
    except OSError as error:
        print(f"File transfer error: {error}")


if __name__ == "__main__":
    main()
```
