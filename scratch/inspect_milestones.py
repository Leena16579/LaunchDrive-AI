with open('c:/Users/gnanv/OneDrive/Desktop/GENAI_PROJECT/template_extracted_text.txt', 'r', encoding='utf-8') as f:
    text = f.read()

pages = text.split('=== PAGE ')
for p_num in range(3, 19):
    if p_num < len(pages):
        print(f"\n==================== PAGE {p_num} ====================")
        # print first 15 lines
        lines = [l.strip() for l in pages[p_num].split('\n') if l.strip()]
        for l in lines[:12]:
            print(l)
