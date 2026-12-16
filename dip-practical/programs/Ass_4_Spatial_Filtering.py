# Ass 4: Image Filtering in Spatial Domain
import cv2
import matplotlib.pyplot as plt

image = cv2.imread('d:\\images\\cameraman.tif', cv2.IMREAD_GRAYSCALE)
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    average_filter = cv2.blur(image, (5, 5))
    gaussian_filter = cv2.GaussianBlur(image, (5, 5), 0)
    median_filter = cv2.medianBlur(image, 5)

    plt.figure(figsize=(12, 8))

    plt.subplot(2, 2, 1)
    plt.title("Original Image")
    plt.imshow(image, cmap='gray')
    plt.axis('off')

    plt.subplot(2, 2, 2)
    plt.title("Average Filter")
    plt.imshow(average_filter, cmap='gray')
    plt.axis('off')

    plt.subplot(2, 2, 3)
    plt.title("Gaussian Filter")
    plt.imshow(gaussian_filter, cmap='gray')
    plt.axis('off')

    plt.subplot(2, 2, 4)
    plt.title("Median Filter")
    plt.imshow(median_filter, cmap='gray')
    plt.axis('off')

    plt.tight_layout()
    plt.show()
