# Ass 2: Color Space Conversion
import cv2

image = cv2.imread('d:\\images\\football.jpg')
if image is None:
    print("Error: Could not load the image. Please check the file path.")
else:
    cv2.imshow("Original Image", image)

    gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    cv2.imshow("Grayscale Image", gray_image)

    hsv_image = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
    cv2.imshow("HSV Image", hsv_image)

    lab_image = cv2.cvtColor(image, cv2.COLOR_BGR2LAB)
    cv2.imshow("LAB Image", lab_image)

    rgb_image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    cv2.imshow("RGB Image", rgb_image)

    cv2.waitKey(0)
    cv2.destroyAllWindows()
