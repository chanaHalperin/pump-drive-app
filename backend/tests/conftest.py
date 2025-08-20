import logging

import pytest


@pytest.fixture(scope='session', autouse=True)
def disable_real_loggers():
    """
    מונע יצירה של קבצי לוג אמיתיים במהלך טסטים.
    מחליף את כל ה־logger ב־NullHandler.
    """
    loggers = [
        logging.getLogger(name) for name in logging.root.manager.loggerDict
    ]

    for logger in loggers:
        logger.handlers = [logging.NullHandler()]

    logging.getLogger().handlers = [logging.NullHandler()]

    yield

    for logger in loggers:
        logger.handlers = []
    logging.getLogger().handlers = []
