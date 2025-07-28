import logging
import os
import time
from datetime import datetime
import threading

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LOG_DIR = os.path.join(BASE_DIR, "logs")

def create_log_directory(directory):
    if not os.path.exists(directory):
        os.makedirs(directory)

def setup_logging():
    create_log_directory(LOG_DIR)

    ERROR_LOG_FILE = os.path.join(LOG_DIR, "error.log")
    INFO_LOG_FILE = os.path.join(LOG_DIR, "info.log")

    logging.basicConfig(
        level=logging.ERROR,
        format="%(asctime)s - %(levelname)s - %(message)s",
        handlers=[
            logging.FileHandler(ERROR_LOG_FILE),
        ],
    )

    info_logger = logging.getLogger("info_logger")
    info_logger.setLevel(logging.INFO)
    info_handler = logging.FileHandler(INFO_LOG_FILE)
    info_handler.setFormatter(logging.Formatter("%(asctime)s - %(levelname)s - %(message)s"))
    info_logger.addHandler(info_handler)

    info_logger.propagate = False

def manage_logs(log_directory, max_age=7 * 24 * 3600):
    while True:
        current_time = time.time()

        for filename in os.listdir(log_directory):
            log_file = os.path.join(log_directory, filename)

            if os.path.isfile(log_file):
                new_lines = []

                with open(log_file, 'r') as file:
                    for line in file:
                        timestamp_str = line.split(" - ")[0]
                        log_time = datetime.strptime(timestamp_str, "%Y-%m-%d %H:%M:%S,%f").timestamp()

                        if current_time - log_time <= max_age:
                            new_lines.append(line)

                with open(log_file, 'w') as file:
                    file.writelines(new_lines)

        time.sleep(10)