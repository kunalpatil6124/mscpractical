# Ass 7: Edge Detection Using Various Operators
import cv2
import matplotlib.pyplot as plt

image = cv2.imread('d:\\images\\cameraman.tif', cv2.IMREAD_GRAYSCALE)
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    sobel_x = cv2.Sobel(image, cv2.CV_64F, 1, 0, ksize=3)  # Horizontal edges
    sobel_y = cv2.Sobel(image, cv2.CV_64F, 0, 1, ksize=3)  # Vertical edges
    sobel_edges = cv2.magnitude(sobel_x, sobel_y)
    canny_edges = cv2.Canny(image, 100, 200)

    plt.figure(figsize=(12, 8))

    plt.subplot(1, 3, 1)
    plt.title("Original Image")
    plt.imshow(image, cmap='gray')
    plt.axis('off')

    plt.subplot(1, 3, 2)
    plt.title("Sobel")
    plt.imshow(sobel_edges, cmap='gray')
    plt.axis('off')

    plt.subplot(1, 3, 3)
    plt.title("Canny")
    plt.imshow(canny_edges, cmap='gray')
    plt.axis('off')

    plt.tight_layout()
    plt.show()
