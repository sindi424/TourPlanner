package com.example.jpademo.api;

import com.example.jpademo.service.dtos.TourDto;
import com.example.jpademo.service.impl.MapApiImpl;
import com.example.jpademo.service.impl.TourServiceImpl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClientException;

import java.util.List;

/**
 * Gives the frontend the route of a tour, so it can draw it on the map.
 * Example: GET /route/1  ->  [[48.23, 16.37], [48.24, 16.38], ...]  (latitude, longitude)
 */
@RestController
@RequestMapping("/route")
public class RouteApi {

    private final TourServiceImpl tourService;
    private final MapApiImpl mapApi;

    public RouteApi(TourServiceImpl tourService, MapApiImpl mapApi) {
        this.tourService = tourService;
        this.mapApi = mapApi;
    }

    @GetMapping("/{tourId}")
    public ResponseEntity<List<double[]>> getRoute(@PathVariable Long tourId) {
        TourDto tour = tourService.findTourById(tourId);

        try {
            // first turn the addresses into coordinates, then ask for the route between them
            String start = mapApi.searchAddress(tour.getStartLocation());
            String end = mapApi.searchAddress(tour.getEndLocation());
            List<double[]> route = mapApi.searchDirection(start, end, tour.getTransportType());
            return ResponseEntity.ok(route);
        } catch (RestClientException e) {
            // OpenRouteService could not be reached or did not like the request
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY).build();
        }
    }
}
