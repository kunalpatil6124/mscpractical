# Ass 5: Image Filtering in Frequency Domain
import cv2
import numpy as np
import matplotlib.pyplot as plt

image = cv2.imread('d:\\images\\cameraman.tif', cv2.IMREAD_GRAYSCALE)
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    f = np.fft.fft2(image)
    fshift = np.fft.fftshift(f)
    magnitude_spectrum = np.log(np.abs(fshift) + 1)

    rows, cols = image.shape
    crow, ccol = rows // 2, cols // 2  # Center of the image (zero frequency)
    radius = 30  # Radius of the filter

    low_pass_filter = np.zeros((rows, cols), np.uint8)
    center = (ccol, crow)
    cv2.circle(low_pass_filter, center, radius, 1, thickness=-1)

    fshift_lp = fshift * low_pass_filter
    magnitude_spectrum_lp = np.log(np.abs(fshift_lp) + 1)

    high_pass_filter = np.ones((rows, cols), np.uint8)
    high_pass_filter[max(0, crow - radius):crow + radius, max(0, ccol - radius):ccol + radius] = 0

    fshift_hp = fshift * high_pass_filter
    magnitude_spectrum_hp = np.log(np.abs(fshift_hp) + 1)

    f_ishift_lp = np.fft.ifftshift(fshift_lp)
    img_back_lp = np.fft.ifft2(f_ishift_lp)
    img_back_lp = np.abs(img_back_lp)

    f_ishift_hp = np.fft.ifftshift(fshift_hp)
    img_back_hp = np.fft.ifft2(f_ishift_hp)
    img_back_hp = np.abs(img_back_hp)

    plt.figure(figsize=(12, 8))

    plt.subplot(2, 3, 1)
    plt.title("Original Image")
    plt.imshow(image, cmap='gray')
    plt.axis('off')

    plt.subplot(2, 3, 2)
    plt.title("Magnitude Spectrum (FFT)")
    plt.imshow(magnitude_spectrum, cmap='gray')
    plt.axis('off')

    plt.subplot(2, 3, 3)
    plt.title("Low-pass Filtered Image")
    plt.imshow(img_back_lp, cmap='gray')
    plt.axis('off')

    plt.subplot(2, 3, 4)
    plt.title("Magnitude Spectrum (Low-pass)")
    plt.imshow(magnitude_spectrum_lp, cmap='gray')
    plt.axis('off')

    plt.subplot(2, 3, 5)
    plt.title("High-pass Filtered Image")
    plt.imshow(img_back_hp, cmap='gray')
    plt.axis('off')

    plt.subplot(2, 3, 6)
    plt.title("Magnitude Spectrum (High-pass)")
    plt.imshow(magnitude_spectrum_hp, cmap='gray')
    plt.axis('off')

    plt.tight_layout()
    plt.show()
