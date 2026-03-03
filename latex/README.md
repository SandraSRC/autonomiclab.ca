# LaTeX Referral Form

The `referral-form.tex` file contains the bilingual (EN/FR) physician referral form for the Autonomic Testing Lab.

## Requirements

- LaTeX distribution (e.g., [MacTeX](https://www.tug.org/mactex/) on macOS, or TeX Live on Linux)
- Required packages: `xcolor`, `tabularx`, `booktabs`, `array`, `enumitem`, `parskip`, `microtype`, `fancyhdr`, `lmodern`

## Compilation

```bash
cd latex/
./compile.sh
```

Or manually:

```bash
cd latex/
pdflatex referral-form.tex
pdflatex referral-form.tex   # Run twice for proper cross-references
cp referral-form.pdf ../public/pdfs/referral-form-bilingual.pdf
```

## Output

The compiled PDF is placed at `public/pdfs/referral-form-bilingual.pdf` and is served at `/pdfs/referral-form-bilingual.pdf` on the website.
