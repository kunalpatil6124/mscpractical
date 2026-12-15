import socket
import threading

server = socket.socket()
server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
server.bind(("localhost", 9999))  # Use server IP on separate PCs
server.listen()
print("TCP Concurrent Server is listening...")


def handle_client(conn, addr):
    print(f"Connected by {addr}")
    conn.send(b"Welcome to the server!")
    msg = conn.recv(1024).decode()
    print(f"Received from {addr}: {msg}")
    conn.close()


while True:
    conn, addr = server.accept()
    threading.Thread(target=handle_client, args=(conn, addr)).start()
