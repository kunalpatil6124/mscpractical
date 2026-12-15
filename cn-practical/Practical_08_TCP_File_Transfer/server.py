import socket


def write_and_send_file(filename, conn):
    # Write some data to the file
    with open(filename, 'w') as file:
        file.write("Hello, this is the data written by the server.\n")
        file.write("This file will be sent to the client.\n")
    # Now, send the file
    with open(filename, 'rb') as file:
        data = file.read()
        conn.sendall(data)


def main():
    host = '127.0.0.1'  # Localhost
    port = 65432  # Arbitrary non-privileged port
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        s.bind((host, port))
        s.listen()
        print(f"Server listening on {host}:{port}")
        conn, addr = s.accept()
        with conn:
            print(f"Connected by {addr}")
            filename = "myFile.txt"  # File to create and send
            write_and_send_file(filename, conn)
            print("File written and sent successfully")


if __name__ == "__main__":
    main()
