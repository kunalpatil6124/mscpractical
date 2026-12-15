import socket

c = socket.socket()
c.connect(('localhost', 9999))
c.send(b"DateTime")
print("Received:", c.recv(1024).decode())
c.close()
