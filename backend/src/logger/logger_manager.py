import logging
import os
from logging.handlers import TimedRotatingFileHandler
from const.const_logger import LOG_DIR, ERROR_LOG_FILE, INFO_LOG_FILE

def create_log_directory(directory):
    if not os.path.exists(directory):
        os.makedirs(directory)

def setup_logger(name, log_file, level=logging.ERROR):
    handler = TimedRotatingFileHandler(log_file, when="midnight", interval=7)
    handler.setFormatter(logging.Formatter("%(asctime)s - %(levelname)s - %(message)s"))

    logger = logging.getLogger(name)
    logger.setLevel(level)
    logger.addHandler(handler)
    logger.propagate = False
    return logger

def setup_logging():
    create_log_directory(LOG_DIR)

    error_logger = setup_logger("error_logger", ERROR_LOG_FILE, level=logging.ERROR)
    info_logger = setup_logger("info_logger", INFO_LOG_FILE, level=logging.INFO)

    return info_logger, error_logger
