import logging
import os
from logging.handlers import RotatingFileHandler

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LOG_CONFIG = {
    "error_log_file": os.path.join(BASE_DIR, "error.log"),
    "info_log_file": os.path.join(BASE_DIR, "info.log"),
    "max_log_size": 5 * 1024 * 1024, 
    "backup_count": 3,  
}

def setup_logger(name, log_file, level=logging.INFO):
    logger = logging.getLogger(name)
    logger.setLevel(level)

    handler = RotatingFileHandler(
        log_file, maxBytes=LOG_CONFIG["max_log_size"], backupCount=LOG_CONFIG["backup_count"]
    )
    formatter = logging.Formatter("%(asctime)s - %(levelname)s - %(message)s")
    handler.setFormatter(formatter)

    logger.addHandler(handler)
    return logger

error_logger = setup_logger("error_logger", LOG_CONFIG["error_log_file"], logging.ERROR)
info_logger = setup_logger("info_logger", LOG_CONFIG["info_log_file"], logging.INFO)