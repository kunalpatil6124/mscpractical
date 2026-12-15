import socket
from datetime import datetime

with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
    s.bind(("localhost", 9999))
    print("UDP DateTime server is listening")
    data, addr = s.recvfrom(1024)
    # print(f"Received request from {addr}")
    DateTime = datetime.now().strftime("%y-%m-%d %H:%M:%S")
    s.sendto(DateTime.encode(), addr)
