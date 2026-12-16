# Ass 6: Image Restoration
import cv2
import numpy as np
import matplotlib.pyplot as plt


def add_salt_and_pepper_noise(image, salt_prob, pepper_prob):
    noisy_image = image.copy()
    total_pixels = image.size
    num_salt = int(salt_prob * total_pixels)
    salt_coords = [np.random.randint(0, i, num_salt) for i in image.shape]
    noisy_image[salt_coords[0], salt_coords[1]] = 255  # Set salt (white)

    num_pepper = int(pepper_prob * total_pixels)
    pepper_coords = [np.random.randint(0, i, num_pepper) for i in image.shape]
    noisy_image[pepper_coords[0], pepper_coords[1]] = 0  # Set pepper (black)
    return noisy_image


image = cv2.imread('d:\\images\\cameraman.tif', cv2.IMREAD_GRAYSCALE)
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    noisy_image = add_salt_and_pepper_noise(image, salt_prob=0.05, pepper_prob=0.05)

    # Display the original and noisy images
    plt.figure(figsize=(10, 5))
    plt.subplot(1, 2, 1)
    plt.title("Original Image")
    plt.imshow(image, cmap='gray')
    plt.axis('off')

    plt.subplot(1, 2, 2)
    plt.title("Noisy Image")
    plt.imshow(noisy_image, cmap='gray')
    plt.axis('off')

    plt.tight_layout()
    plt.show()
