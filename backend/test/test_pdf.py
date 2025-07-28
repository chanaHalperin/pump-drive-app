from weasyprint import HTML

def generate_pdf_from_html(html_content: str, output_path: str) -> str:
    try:
        HTML(string=html_content).write_pdf(output_path)
        return output_path
    except Exception as e:
        error_msg = f"🚨 PDF generation failed: {str(e)}"
        return error_msg

if __name__ == "__main__":
    html = """
    <html>
    <head>
        <style>
            body { font-family: sans-serif; padding: 2em; }
            h1 { color: #336699; }
            p { font-size: 16px; line-height: 1.6; }
            table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 20px;
            }
            th, td {
                border: 1px solid #ccc;
                padding: 8px;
                text-align: left;
            }
            th {
                background-color: #f2f2f2;
            }
            img {
                max-width: 200px;
                margin-top: 20px;
            }
        </style>
    </head>
    <body>
        <h1>דוח בדיקה - יולי 2025</h1>
        <p>שלום! זהו מסמך PDF שנוצר אוטומטית על ידי <strong>WeasyPrint</strong> בתוך קונטיינר Docker.</p>

        <table>
            <thead>
                <tr>
                    <th>שם</th>
                    <th>סטטוס</th>
                    <th>תאריך</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>יוסי כהן</td>
                    <td>מאושר</td>
                    <td>2025-07-28</td>
                </tr>
                <tr>
                    <td>דנה לוי</td>
                    <td>ממתין</td>
                    <td>2025-07-27</td>
                </tr>
            </tbody>
        </table>

        <img src="https://d3m9l0v76dty0.cloudfront.net/system/photos/13953671/large/91c4a798deb88d0c5d36317c63ff56fd.jpg" alt="Sample Image" />
    </body>
    </html>
    """

    output_file = "/output/hello.pdf"
    path = generate_pdf_from_html(html, output_file)
    print(f"✅ PDF generated: {path}")

