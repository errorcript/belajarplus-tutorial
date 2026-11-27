import pypdf

reader = pypdf.PdfReader(r'H:\My Drive\Trainer\bop\4561337327_OKT_2026 (1).pdf')
full_text = ''
for i, page in enumerate(reader.pages):
    full_text += f'\n--- PAGE {i+1} ---\n' + page.extract_text()
with open('bca_oct_extracted.txt', 'w', encoding='utf-8') as f:
    f.write(full_text)
print('Successfully extracted', len(reader.pages), 'pages')
