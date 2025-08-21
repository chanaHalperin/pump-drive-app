from weasyprint import HTML


def generate_pdf_from_html(html_content: str, output_path: str) -> str:
    try:
        HTML(string=html_content).write_pdf(output_path)
        return output_path
    except Exception as e:
        error_msg = f'🚨 PDF generation failed: {str(e)}'
        return error_msg
