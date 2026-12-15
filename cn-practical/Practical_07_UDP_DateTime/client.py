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
