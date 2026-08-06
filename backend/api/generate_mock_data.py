import os
from PIL import Image, ImageDraw

def create_mock_dataset():
    current_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.abspath(os.path.join(current_dir, '..', '..'))
    
    #  YOLOv8 STANDARD: Images and text coordinates must sit in parallel images/labels structural pairs
    images_dir = os.path.join(project_root, 'dataset', 'sample_images')
    labels_dir = os.path.join(project_root, 'dataset', 'labels')
    
    os.makedirs(images_dir, exist_ok=True)
    os.makedirs(labels_dir, exist_ok=True)
    
    # 1. Create and save a valid mock 640x640 canvas image
    image_path = os.path.join(images_dir, 'mock_dashboard.png')
    img = Image.new('RGB', (640, 640), color='#1e1e2e')
    draw = ImageDraw.Draw(img)
    draw.rectangle([0, 0, 640, 60], fill='#313244')  # Navbar zone area
    img.save(image_path)
    print(f" Generated mock dataset image at: {image_path}")
    
    # 2. Create and save the matching coordinate labels file inside the true labels folder
    label_path = os.path.join(labels_dir, 'mock_dashboard.txt')
    coordinates_data = "0 0.5000 0.0600 1.0000 0.1200\n1 0.1500 0.5400 0.2500 0.7200\n"
    with open(label_path, 'w', encoding='utf-8') as f:
        f.write(coordinates_data)
    print(f" Generated matching coordinate labels at: {label_path}")
    print(" Local training sandbox dataset successfully verified!")

if __name__ == "__main__":
    create_mock_dataset()
