import socket

c = socket.socket()
c.connect(("localhost", 9999))
msg = c.recv(1024).decode()
print(msg)
c.close()
