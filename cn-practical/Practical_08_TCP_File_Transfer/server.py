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
