package com.vijay.jobtracker.service;

import lombok.RequiredArgsConstructor;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;

@Service
@RequiredArgsConstructor
public class ResumeTextExtractorService {

    public String extractText(
            File file
    ) throws IOException {

        try (PDDocument document =
                     PDDocument.load(file)) {

            PDFTextStripper pdfTextStripper =
                    new PDFTextStripper();

            String extractedText =
                    pdfTextStripper.getText(document);

            return normalizeText(extractedText);
        }
    }

    private String normalizeText(
            String text
    ) {

        return text
                .toLowerCase()
                .replaceAll("[^a-zA-Z0-9\\s]", " ")
                .replaceAll("\\s+", " ")
                .trim();
    }
}