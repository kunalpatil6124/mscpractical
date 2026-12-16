# Ass 3: Histogram Equalization
import cv2

image = cv2.imread('d:\\images\\cameraman.tif', cv2.IMREAD_GRAYSCALE)
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    cv2.imshow("Original Image", image)
    equalized_image = cv2.equalizeHist(image)
    cv2.imshow("Histogram Equalized Image", equalized_image)
    cv2.waitKey(0)
    cv2.destroyAllWindows()
