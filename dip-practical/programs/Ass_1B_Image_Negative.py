# Ass 1(B): Image Negative Transformation
import cv2

image = cv2.imread('d:\\images\\cameraman.tif')
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    cv2.imshow("Original Image", image)
    negative_image = 255 - image
    cv2.imshow("Negative Image", negative_image)
    cv2.waitKey(0)
    cv2.destroyAllWindows()
