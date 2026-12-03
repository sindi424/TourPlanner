package com.example.jpademo.service.impl;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MapApiImplTests {

    private final MapApiImpl mapApi = new MapApiImpl("test-key");

    @Test
    void parseRouteCoordinates_swapsLongitudeAndLatitude() {
        // shortened version of a real OpenRouteService answer: points are [longitude, latitude]
        String json = """
                {"features": [{"geometry": {"coordinates": [[16.381, 48.235], [16.392, 48.220]]}}]}
                """;

        List<double[]> route = mapApi.parseRouteCoordinates(json);

        assertEquals(2, route.size());
        assertArrayEquals(new double[]{48.235, 16.381}, route.get(0));
        assertArrayEquals(new double[]{48.220, 16.392}, route.get(1));
    }

    @Test
    void parseRouteCoordinates_returnsEmptyListWhenNoRouteFound() {
        List<double[]> route = mapApi.parseRouteCoordinates("{\"features\": []}");

        assertTrue(route.isEmpty());
    }
}
