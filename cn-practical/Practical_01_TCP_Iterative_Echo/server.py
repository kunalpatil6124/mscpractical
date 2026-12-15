import socket

s = socket.socket()
s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
s.bind(("localhost", 9999))
s.listen(1)
print("waiting for a connection...")
c, addr = s.accept()
print(f"connected with {addr}")
c.send("Welcome students".encode())
c.close()
s.close()
