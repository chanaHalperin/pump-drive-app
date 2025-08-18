import os
import tempfile

from src.services.email_service import send_email_service
from src.services.pdf_service import generate_pdf_from_html


class DummyMail:
    def __init__(self, fail=False):
        self.fail = fail
        self.sent_messages = []

    def send(self, msg):
        if self.fail:
            raise Exception('Simulated email send failure')
        self.sent_messages.append(msg)
        return True


def test_generate_pdf_success():
    html = '<h1>Hello PDF</h1>'
    with tempfile.NamedTemporaryFile(suffix='.pdf', delete=False) as tmp_file:
        pdf_path = tmp_file.name

    result = generate_pdf_from_html(html, pdf_path)

    assert os.path.exists(pdf_path)
    assert result == pdf_path

    os.remove(pdf_path)


def test_generate_pdf_failure():
    html = None
    with tempfile.NamedTemporaryFile(suffix='.pdf', delete=False) as tmp_file:
        pdf_path = tmp_file.name

    result = generate_pdf_from_html(html, pdf_path)

    assert 'PDF generation failed' in result

    if os.path.exists(pdf_path):
        os.remove(pdf_path)


def test_send_email_invalid_address():
    mail = DummyMail()
    result, code = send_email_service(mail, 'invalid-email', 'Subject', 'Body', pdf_path=None)  # noqa: E501

    assert code == 400
    assert 'Invalid email address' in result['error']


def test_send_email_with_pdf(tmp_path):
    mail = DummyMail()
    pdf_file = tmp_path / 'test.pdf'
    pdf_file.write_text('dummy content')

    result, code = send_email_service(mail, 'test@example.com', 'Subject', 'Body', pdf_path=str(pdf_file))  # noqa: E501

    assert code == 200
    assert 'Email sent successfully' in result['message']
    assert len(mail.sent_messages) == 1


def test_send_email_without_pdf():
    mail = DummyMail()
    result, code = send_email_service(mail, 'test@example.com', 'Subject', 'Body', pdf_path=None)  # noqa: E501

    assert code == 200
    assert 'Email sent successfully' in result['message']
    assert len(mail.sent_messages) == 1


def test_send_email_failure(tmp_path):
    mail = DummyMail(fail=True)
    pdf_file = tmp_path / 'test.pdf'
    pdf_file.write_text('dummy content')

    result, code = send_email_service(mail, 'test@example.com', 'Subject', 'Body', pdf_path=str(pdf_file))  # noqa: E501

    assert code == 500
    assert 'Failed to send email' in result['error']
