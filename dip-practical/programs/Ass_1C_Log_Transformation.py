# Ass 1(C): Log Transformation
import cv2
import numpy as np

image = cv2.imread('d:\\images\\cameraman.tif')
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    cv2.imshow("Original Image", image)
    log_transformed = 0.5 * np.log(1 + image.astype(np.float64))
    log_transformed = np.uint8(cv2.normalize(log_transformed, None, 0, 255, cv2.NORM_MINMAX))
    cv2.imshow("Log Transformed Image", log_transformed)
    cv2.waitKey(0)
    cv2.destroyAllWindows()
