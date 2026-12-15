import socket
import datetime

s = socket.socket()
s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
s.bind(('localhost', 9999))
s.listen(1)
print("Server listening")
c, a = s.accept()
c.recv(1024)
c.send(datetime.datetime.now().strftime("%y-%m-%d %H:%M:%S").encode())
c.close()
s.close()
