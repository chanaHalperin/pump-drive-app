from weasyprint import HTML
from tempfile import NamedTemporaryFile

def generate_pdf_from_html(html_content: str) -> str:
    try:
        with NamedTemporaryFile(delete=False, suffix=".pdf") as output_file:
            HTML(string=html_content).write_pdf(output_file.name)
            return output_file.name
    except Exception as e:
        raise ValueError(f"PDF generation failed: {str(e)}")
