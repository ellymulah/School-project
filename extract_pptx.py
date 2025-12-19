from pptx import Presentation

def extract_text_from_pptx(file_path):
    prs = Presentation(file_path)
    text = []
    for slide_number, slide in enumerate(prs.slides, start=1):
        text.append(f"Slide {slide_number}:")
        for shape in slide.shapes:
            if hasattr(shape, "text") and shape.text:
                text.append(shape.text)
            elif shape.has_table:
                table = shape.table
                for row in table.rows:
                    row_text = []
                    for cell in row.cells:
                        row_text.append(cell.text)
                    text.append('\t'.join(row_text))
    return '\n'.join(text)

if __name__ == "__main__":
    file_path = "Fish cage farming proposal presentation.pptx"
    extracted_text = extract_text_from_pptx(file_path)
    print(extracted_text)
