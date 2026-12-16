# Ass 1(D): Power Law Transformation
import cv2
import numpy as np

image = cv2.imread('d:\\images\\cameraman.tif')
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    cv2.imshow("Original Image", image)
    image_normalized = np.float32(image) / 255.0
    gamma = 2.0
    c = 1.0
    power_law_transformed = c * np.power(image_normalized, gamma)
    power_law_transformed = np.uint8(np.clip(power_law_transformed * 255, 0, 255))
    cv2.imshow("Power Law Transformed Image", power_law_transformed)
    cv2.waitKey(0)
    cv2.destroyAllWindows()
