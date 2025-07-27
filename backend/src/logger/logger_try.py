import logging
from logger_config import info_logger

def main():
    # לוג של מידע
    info_logger.info("This is an informational message.")

    # לוג של שגיאה
    logging.error("This is an error message.")

if __name__ == "__main__":
    main()