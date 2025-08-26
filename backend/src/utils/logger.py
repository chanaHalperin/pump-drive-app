import logging
from logging.handlers import TimedRotatingFileHandler
import os

from utils.config import LogsParams


def setup_logger(name, log_file, level=logging.INFO):
    if os.environ.get('TEST_ENV') == 'true':
        handler = logging.NullHandler()
    else:
        os.makedirs(os.path.dirname(log_file), exist_ok=True)
        handler = TimedRotatingFileHandler(log_file, when='midnight', interval=7)

    handler.setFormatter(logging.Formatter('%(asctime)s - %(levelname)s - %(message)s'))

    logger = logging.getLogger(name)
    logger.setLevel(level)
    logger.addHandler(handler)
    logger.propagate = False
    return logger


ERROR_LOGGER = setup_logger(
    'error_logger',
    LogsParams.ERROR_LOG_FILE,
    level=logging.ERROR
)
INFO_LOGGER = setup_logger(
    'info_logger',
    LogsParams.INFO_LOG_FILE,
    level=logging.INFO
)
