from pathlib import Path
from pypdf import PdfReader
p = Path(r'c:\Users\Vivek Thapa\OneDrive\Desktop\Sahil bro project\CR - Multibrand Microsite.pdf')
reader = PdfReader(p)
print('pages', len(reader.pages))
for i, page in enumerate(reader.pages, start=1):
    print('\n=== PAGE', i, '===')
    text = page.extract_text()
    print(text)
