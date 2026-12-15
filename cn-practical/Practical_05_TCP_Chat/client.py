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
