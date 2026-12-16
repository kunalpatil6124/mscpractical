# Ass 8: Global, Adaptive, Otsu's Thresholding
import cv2
import matplotlib.pyplot as plt

image = cv2.imread('d:\\images\\cameraman.tif', cv2.IMREAD_GRAYSCALE)
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    # Global Thresholding
    _, global_thresh = cv2.threshold(image, 127, 255, cv2.THRESH_BINARY)

    # Adaptive Thresholding
    adaptive_thresh = cv2.adaptiveThreshold(
        image, 255, cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY, 11, 2
    )

    # Otsu's Thresholding
    _, otsu_thresh = cv2.threshold(image, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)

    plt.figure(figsize=(12, 8))

    plt.subplot(1, 4, 1)
    plt.title("Original")
    plt.imshow(image, cmap='gray')
    plt.axis('off')

    plt.subplot(1, 4, 2)
    plt.title("Global")
    plt.imshow(global_thresh, cmap='gray')
    plt.axis('off')

    plt.subplot(1, 4, 3)
    plt.title("Adaptive")
    plt.imshow(adaptive_thresh, cmap='gray')
    plt.axis('off')

    plt.subplot(1, 4, 4)
    plt.title("Otsu")
    plt.imshow(otsu_thresh, cmap='gray')
    plt.axis('off')

    plt.tight_layout()
    plt.show()
