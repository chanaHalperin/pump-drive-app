import re


EMAIL_REGEX = r'^[\w\.-]+@[\w\.-]+\.\w+$'

def validate_email(email: str) -> bool:
    return re.match(EMAIL_REGEX, email) is not None
