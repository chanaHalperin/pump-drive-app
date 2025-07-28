import smtplib
from email.message import EmailMessage

def send_email(subject, body, to_email, pdf_path=None):
    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = "you@example.com"
    msg["To"] = to_email
    msg.set_content(body)

    if pdf_path:
        with open(pdf_path, "rb") as f:
            pdf_data = f.read()
        msg.add_attachment(pdf_data, maintype="application", subtype="pdf", filename="document.pdf")

    with smtplib.SMTP("your.smtp.server", 587) as server:
        server.starttls()
        server.login("your_username", "your_password")
        server.send_message(msg)
