package com.example.jpademo.service.impl;

import com.example.jpademo.api.MapApi;
import com.example.jpademo.persistence.entities.TourEntity;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

@Component
public class MapApiImpl implements MapApi {

    private final String apiKey;

    public MapApiImpl(@Value("${ors.api-key}") String apiKey) {
        this.apiKey = apiKey;

    }

    @Override
    public String searchAddress(String text) {
        RestTemplate restTemplate = new RestTemplate();
        ResponseEntity<String> response = restTemplate.getForEntity(
                "https://api.heigit.org/pelias/v1/search?boundary.country=AT&api_key=" + apiKey + "&text=" + text,
                String.class);

        String coordinate = response.getBody().substring(response.getBody().indexOf("coordinates") + 14, response.getBody().indexOf("properties") - 4);
        System.out.println(response);
        return coordinate;
    }

    @Override
    public TourEntity searchTourInformation(TourEntity tourEntity){
        String start = this.searchAddress(tourEntity.getStartLocation());
        String end = this.searchAddress(tourEntity.getEndLocation());

        String profile = tourEntity.getTransportType();
        RestTemplate restTemplate = new RestTemplate();
        ResponseEntity<String> response = restTemplate.getForEntity(
                "https://api.heigit.org/openrouteservice/v2/directions/" + profile + "?api_key=" + apiKey + "&start=" + start + "&end=" + end,
                String.class);

        if (response.getStatusCode() == HttpStatus.OK) {
            JSONObject jsonResponse = new JSONObject(response.getBody());
            System.out.println(jsonResponse);

            JSONArray features = jsonResponse.getJSONArray("features");
            if (features.length() < 1) {
                return null;
            }

            JSONObject properties = features.getJSONObject(0).getJSONObject("properties");
            JSONArray segments = properties.getJSONArray("segments");
            JSONObject firstSegment = segments.getJSONObject(0);
            double distance = firstSegment.getDouble("distance");
            double seconds = firstSegment.getDouble("duration");

            long wholeMinutes = (long) (seconds / 60);
            Duration duration = Duration.ofMinutes(wholeMinutes);

            tourEntity.setTourDistance(distance);
            tourEntity.setEstimatedTime(duration);
        }

            return tourEntity;
    }

    @Override
    public List<double[]> searchDirection(String start, String end) {
        String[] profiles = {"driving-car", "cycling-regular", "foot-walking"};
        String profile = profiles[2];
        RestTemplate restTemplate = new RestTemplate();
        ResponseEntity<String> response = restTemplate.getForEntity(
                "https://api.heigit.org/openrouteservice/v2/directions/" + profile + "?api_key=" + apiKey + "&start=" + start + "&end=" + end,
                String.class);

        List<double[]> routeCoordinates = new ArrayList<>();
        if (response.getStatusCode() == HttpStatus.OK) {
            JSONObject jsonResponse = new JSONObject(response.getBody());
            System.out.println(jsonResponse);

            JSONArray features = jsonResponse.getJSONArray("features");
            if (features.length() < 1) {
                return null;
            }
            JSONObject geometry = features.getJSONObject(0).getJSONObject("geometry");
            JSONArray coordinates = geometry.getJSONArray("coordinates");

            // Swapping longitude and latitude for each coordinate
            for (int i = 0; i < coordinates.length(); i++) {
                JSONArray coord = coordinates.getJSONArray(i);
                double longitude = coord.getDouble(0);
                double latitude = coord.getDouble(1);
                routeCoordinates.add(new double[]{latitude, longitude});
            }
        }
        return routeCoordinates;
    }
}
