#!/bin/bash
# Compile the referral form LaTeX to PDF

set -e

cd "$(dirname "$0")"

echo "Compiling referral-form.tex..."
pdflatex -interaction=nonstopmode referral-form.tex
pdflatex -interaction=nonstopmode referral-form.tex  # Run twice for proper layout

echo "Moving PDF to public/pdfs/..."
cp referral-form.pdf ../public/pdfs/referral-form-bilingual.pdf

echo "Done! PDF available at public/pdfs/referral-form-bilingual.pdf"
