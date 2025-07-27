import os
import time
from logger_config import LOG_CONFIG
from logger_config import error_logger
from logger_config import info_logger

def clear_logs_if_needed():
    for log_file in [LOG_CONFIG["error_log_file"], LOG_CONFIG["info_log_file"]]:
        if os.path.exists(log_file) and os.path.getsize(log_file) > LOG_CONFIG["max_log_size"]:
            with open(log_file, "w"):
                pass  

def clear_logs_periodically(interval=86400):  # ברירת מחדל: פעם ביום
    while True:
        clear_logs_if_needed()
        time.sleep(interval)

def log_error(message):
    error_logger.error(message)

def log_info(message):
    info_logger.info(message)