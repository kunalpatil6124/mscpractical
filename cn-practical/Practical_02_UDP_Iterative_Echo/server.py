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
