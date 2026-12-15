import socket
import threading

clients = []


def handle_client(client_socket, client_address):
    print(f"New connection: {client_address}")
    while True:
        try:
            # Receive message from the client
            message = client_socket.recv(1024).decode('utf-8')
            if not message:
                break
            print(f"{client_address} says: {message}")
            # Broadcast the message to all connected clients
            broadcast_message(f"{client_address} says: {message}", client_socket)
        except:
            break
    if client_socket in clients:
        clients.remove(client_socket)
    client_socket.close()


def broadcast_message(message, sender_socket):
    for client in list(clients):
        if client != sender_socket:
            try:
                client.send(message.encode('utf-8'))
            except:
                client.close()
                if client in clients:
                    clients.remove(client)


def start_server(host='127.0.0.1', port=65432):
    server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    server_socket.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    server_socket.bind((host, port))
    server_socket.listen()
    print(f"Server started on {host}:{port}")
    while True:
        client_socket, client_address = server_socket.accept()
        clients.append(client_socket)
        # Start a new thread for each client
        client_thread = threading.Thread(target=handle_client, args=(client_socket, client_address))
        client_thread.start()


if __name__ == "__main__":
    start_server()
