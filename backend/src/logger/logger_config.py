import logging
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
LOG_DIR = os.path.join(BASE_DIR, "logs")
os.makedirs(LOG_DIR, exist_ok=True)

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