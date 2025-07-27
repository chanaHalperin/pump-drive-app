from logger_manager import *

def main():
    info_logger.info("This is an informational message.")
    logging.error("This is an error message.")

if __name__ == "__main__":
   log_thread.start()
   main()
   while True:
    time.sleep(1)