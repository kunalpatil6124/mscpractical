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
