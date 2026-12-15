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
