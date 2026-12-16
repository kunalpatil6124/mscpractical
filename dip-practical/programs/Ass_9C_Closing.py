# Ass 9(C): Morphological Operation - Closing
import cv2
import numpy as np
import matplotlib.pyplot as plt

image = cv2.imread('d:\\images\\erosion1.jpg')
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    kernel = np.ones((5, 5), np.uint8)
    closing = cv2.morphologyEx(gray_image, cv2.MORPH_CLOSE, kernel)

    plt.figure(figsize=(12, 8))

    plt.subplot(1, 2, 1)
    plt.title("Original")
    plt.imshow(gray_image, cmap='gray')
    plt.axis('off')

    plt.subplot(1, 2, 2)
    plt.title("Closing")
    plt.imshow(closing, cmap='gray')
    plt.axis('off')

    plt.tight_layout()
    plt.show()
