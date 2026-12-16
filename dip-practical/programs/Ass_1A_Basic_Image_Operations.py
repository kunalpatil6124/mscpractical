# Ass 1(A): Basic Image Operations
import cv2
import numpy as np

image = cv2.imread('d:\\images\\cameraman.tif')
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    cv2.imshow("Original Image", image)
    incr_image = np.clip(image.astype(np.int16) + 50, 0, 255).astype(np.uint8)
    decr_image = np.clip(image.astype(np.int16) - 50, 0, 255).astype(np.uint8)
    cv2.imshow("Brightness Improved", incr_image)
    cv2.imshow("Brightness Decreased", decr_image)
    cv2.waitKey(0)
    cv2.destroyAllWindows()
