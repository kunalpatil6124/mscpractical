import socket

c = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
c.sendto(b"Hello UDP Server", ("localhost", 9999))  # Use server IP on separate PCs
data, _ = c.recvfrom(1024)
print("Received:", data.decode())
c.close()
