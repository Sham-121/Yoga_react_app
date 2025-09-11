from ultralytics import YOLO
import cv2

model = YOLO(r"C:\Users\user\Desktop\Yoga_react_app\backend\model\weights\best.pt")   # your trained weights
img = cv2.imread(r"backend\image.png")

results = model(img, conf=0.5, show=True)  # show window with preds
print(results[0].keypoints)  # should NOT be None
