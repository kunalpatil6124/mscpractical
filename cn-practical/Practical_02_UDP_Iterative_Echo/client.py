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
