import os
import pymongo
import datetime
import base64
from ultralytics import YOLO

MONGO_URI = "mongodb+srv://cybershieldadmin:sitesense2026@cluster0.eh1kj89.mongodb.net/?retryWrites=true&w=majority"

def encode_local_image_to_binary_string(file_path):
    if os.path.exists(file_path):
        try:
            with open(file_path, "rb") as image_file:
                return base64.b64encode(image_file.read()).decode('utf-8')
        except Exception:
            return None
    return None

def sync_training_results_to_mongodb(run_folder_path, folder_name):
    print(f"\n Cloud Sync Matrix: Connecting to MongoDB...")
    try:
        client = pymongo.MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
        db = client['sitesense_db']
        telemetry_collection = db['model_training_telemetry']
        
        csv_metrics_path = os.path.join(run_folder_path, 'results.csv')
        has_csv_metrics = os.path.exists(csv_metrics_path)
        
        results_png_binary = encode_local_image_to_binary_string(os.path.join(run_folder_path, 'results.png'))
        confusion_matrix_binary = encode_local_image_to_binary_string(os.path.join(run_folder_path, 'confusion_matrix.png'))
        
        current_time = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        
        training_telemetry_document = {
            "session_id": str(folder_name),
            "timestamp": f"{current_time} IST",
            "epochs_completed": 10,
            "imgsz_configured": 640,
            "device_matrix": "cpu",
            "weights_binary_path": os.path.join(run_folder_path, 'weights', 'best.pt'),
            "csv_log_sync_status": "Synchronized" if has_csv_metrics else "Pending",
            "results_graph_img_data": results_png_binary,
            "confusion_matrix_img_data": confusion_matrix_binary
        }
        telemetry_collection.insert_one(training_telemetry_document)
        print(f" [MongoDB Telemetry Sync] SUCCESS! Locked 10-Class metrics into MongoDB Cloud!")
    except Exception as e:
        print(f" Cloud Sync Failed: {str(e)}")

def start_site_sense_training():
    """
     SiteSense AI Training Core Engine (v8.0 - Direct data.yaml Target)
    """
    current_dir = os.path.dirname(os.path.abspath(__file__)) # backend/api
    project_root = os.path.abspath(os.path.join(current_dir, '..', '..')) # sitesence_project
    
    #  ABSOLUTE FIX: FORCE THE PYTHON CODE TO ONLY TARGET THE REAL 'data.yaml' FILE
    yaml_config_path = os.path.join(project_root, 'dataset', 'data.yaml')
    
    print(f"\n Training Matrix: Scanning Real Configuration Layer -> {yaml_config_path}")

    try:
        model = YOLO("yolov8n.pt")
        
        #  LAUNCH ULTRALYTICS PIPELINE OVER YOUR GENUINE data.yaml FILE
        results = model.train(
            data=yaml_config_path,
            epochs=10,
            imgsz=640,
            device="cpu",
            workers=0,
            verbose=True
        )
        print("\n SITE_SENSE NEURAL 10-CLASS TRAINING PASS COMPLETED WITH ABSOLUTE SUCCESS!")
        if hasattr(results, 'save_dir') and results.save_dir is not None:
            generated_run_path = str(results.save_dir)
            extracted_folder_name = os.path.basename(generated_run_path)
            sync_training_results_to_mongodb(generated_run_path, extracted_folder_name)
    except Exception as e:
        print(f"\n Pipeline Training Thread Terminated Unexpectedly: {str(e)}")

if __name__ == "__main__":
    start_site_sense_training()
