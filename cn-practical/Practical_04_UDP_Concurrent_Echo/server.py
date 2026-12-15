import socket
import threading

s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.bind(("localhost", 9999))  # Use server IP on separate PCs
print("UDP Server is listening...")


def handle_client(data, addr, sock):
    print(f"Received from {addr}: {data.decode()}")
    sock.sendto(b"Hello from UDP Concurrent Server", addr)


while True:
    data, addr = s.recvfrom(1024)
    threading.Thread(target=handle_client, args=(data, addr, s)).start()
