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
