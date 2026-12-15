import socket

c = socket.socket()
c.connect(("localhost", 9999))  # Use server IP on separate PCs
msg = c.recv(1024).decode()
print(msg)
c.send("Hello Server".encode())
c.close()
