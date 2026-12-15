import socket


def receive_file(filename, conn):
    # Receive and write the file content
    with open(filename, 'wb') as file:
        while True:
            data = conn.recv(1024)
            if not data:
                break
            file.write(data)


def main():
    host = '127.0.0.1'  # The server's hostname or IP address
    port = 65432  # The port used by the server
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.connect((host, port))
        print(f"Connected to server at {host}:{port}")
        filename = "received_myFile.txt"  # File to save as
        receive_file(filename, s)
        print("File received successfully")


if __name__ == "__main__":
    main()
