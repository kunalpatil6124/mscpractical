import socket

with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as c:
    c.sendto(b"Give me Current Date and Time", ("localhost", 9999))
    data, addr = c.recvfrom(1024)
    print(f"Received Date & Time from: {data.decode()}")
