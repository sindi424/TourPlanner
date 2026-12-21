# Tour Planner

App to plan tours (hiking, biking, ...) and keep a log of every time you did one.
Team project (2 people) for university.

Backend with Spring Boot + PostgreSQL, frontend with React.

## Features

- create, edit and delete tours (start, destination, transport type)
- distance and estimated time are calculated with the OpenRouteService API
- tour logs for each tour: date, comment, difficulty, distance, time, rating
- popularity and child friendliness of a tour are calculated from its logs
- PDF reports for a single tour and a summary of all tours (iText)
- address search through OpenRouteService (backend endpoint)

## Running it

You need Java 17+, Docker and Node.js.

1. Start the database (postgres on port 5433):
   ```bash
   docker compose up -d
   ```

2. Create `src/main/resources/secret.properties` (it's in .gitignore, so it's not on GitHub):
   ```
   spring.datasource.password=postgres
   ors.api-key=<your key>
   ```
   A free key for OpenRouteService can be made on https://openrouteservice.org

3. Start the backend (port 8080):
   ```bash
   ./mvnw spring-boot:run        # on Windows: mvnw.cmd
   ```

4. Start the frontend (port 3000):
   ```bash
   cd src/main/frontend
   npm install
   npm start
   ```

The tables are created automatically by Hibernate.

## Project structure

```
api/           REST controllers
service/       business logic, DTOs and mappers (entity <-> DTO)
persistence/   JPA entities and repositories
frontend/      React app
Documentation/ protocol, UML diagram and the Postman collection
```

The layers only talk to each other through DTOs, so a change in the database doesn't
break the API.

## API

| Method | Path                  | Description              |
|--------|-----------------------|--------------------------|
| GET    | /tour                 | all tours                |
| GET    | /tour/id/{id}         | one tour                 |
| POST   | /tour                 | create tour              |
| PUT    | /tour/id/{id}         | update tour              |
| DELETE | /tour/id/{id}         | delete tour              |
| GET    | /tour-logs/{id}       | logs of a tour           |
| POST   | /tour-logs            | create log               |
| PUT    | /tour-logs/{id}       | update log               |
| DELETE | /tour-logs/{id}       | delete log               |
| GET    | /address/search/{text}| address suggestions      |
| GET    | /report/tour/{tourId} | PDF report of one tour   |
| GET    | /report/summary       | PDF summary of all tours |

All requests are also in `TourPlanner.postman_collection.json`.

## Tests

`./mvnw test`, unit tests for the services (tours, tour logs, reports) with Mockito.
