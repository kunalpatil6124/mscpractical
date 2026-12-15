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
