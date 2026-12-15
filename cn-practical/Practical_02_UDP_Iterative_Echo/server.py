import socket

s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.bind(("localhost", 9999))
print("UDP server waiting...")
while True:
    data, addr = s.recvfrom(1024)
    s.sendto(data, addr)  # echo back
