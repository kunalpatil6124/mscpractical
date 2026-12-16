# Ass 9(A): Morphological Operation - Erosion and Dilation
import cv2
import numpy as np
import matplotlib.pyplot as plt

image = cv2.imread('d:\\images\\im2.png')
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    kernel = np.ones((5, 5), np.uint8)
    erosion = cv2.erode(gray_image, kernel, iterations=1)
    dilate = cv2.dilate(gray_image, kernel, iterations=1)

    plt.figure(figsize=(12, 8))

    plt.subplot(1, 3, 1)
    plt.title("Original")
    plt.imshow(gray_image, cmap='gray')
    plt.axis('off')

    plt.subplot(1, 3, 2)
    plt.title("Erosion")
    plt.imshow(erosion, cmap='gray')
    plt.axis('off')

    plt.subplot(1, 3, 3)
    plt.title("Dilate")
    plt.imshow(dilate, cmap='gray')
    plt.axis('off')

    plt.tight_layout()
    plt.show()
