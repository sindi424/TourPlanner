package com.example.jpademo.api;

import com.example.jpademo.service.dtos.TourDto;
import com.example.jpademo.service.dtos.TourLogDto;
import com.example.jpademo.service.impl.ReportService;
import com.example.jpademo.service.impl.TourLogService;
import com.example.jpademo.service.impl.TourServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping(path = "report")
public class ReportApi {

    @Autowired
    private ReportService reportService;
    @Autowired
    private TourServiceImpl tourServiceImpl;
    @Autowired
    private TourLogService tourLogService;

    @GetMapping("/tour/{tourId}")
    public ResponseEntity<byte[]> getTourReport(@PathVariable Long tourId,
                                                @RequestParam(required = false) String target) throws IOException {
        TourDto tour = tourServiceImpl.findTourById(tourId);
        List<TourLogDto> logs = tourLogService.findAllLogsByTour(tourId);
        byte[] pdf = reportService.createTourReport(tour, logs);
        return pdfResponse(pdf, target, "Tour" + tourId + "_tourReport.pdf");
    }

    @GetMapping("/summary")
    public ResponseEntity<byte[]> getSummary(@RequestParam(required = false) String target) throws IOException {
        byte[] pdf = reportService.createSummaryReport();
        return pdfResponse(pdf, target, "summaryReport.pdf");
    }

    private ResponseEntity<byte[]> pdfResponse(byte[] pdf, String target, String defaultName) {
        String fileName = (target == null || target.isBlank()) ? defaultName : target;
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment().filename(fileName).build().toString())
                .body(pdf);
    }
}
