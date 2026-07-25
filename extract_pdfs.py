import os
import pypdf

pdf_files = [
    "docs/Apollo Inffratech Group Profile.pdf",
    "docs/ATP 45 TSC.pdf",
    "docs/ATP_30_45_60_PLCcdr17c2c.pdf",
    "docs/ATP_31_PLC_pnc_9_23.pdf",
    "docs/fixed-Form-Concrete-Road-Paver.pdf",
    "carmix_book_2025 -WA.pdf"
]

with open("pdf_details.txt", "w", encoding="utf-8") as out:
    for pdf_path in pdf_files:
        out.write(f"\n========================================\nFILE: {pdf_path}\n========================================\n")
        if not os.path.exists(pdf_path):
            out.write("File not found!\n")
            continue
        try:
            reader = pypdf.PdfReader(pdf_path)
            out.write(f"Total Pages: {len(reader.pages)}\n")
            for idx in range(len(reader.pages)):
                text = reader.pages[idx].extract_text() or ""
                lines = [line.strip() for line in text.splitlines() if line.strip()]
                if lines:
                    out.write(f"--- Page {idx + 1} ---\n")
                    out.write("\n".join(lines[:20]) + "\n\n")
        except Exception as e:
            out.write(f"Error: {e}\n")

print("Done extracting pdf_details.txt")
