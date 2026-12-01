# Test files created with AI in order to ensure everything works during development 

from fastapi.testclient import TestClient
from main import app

# Create a test client for our FastAPI application
client = TestClient(app)


# Test the homepage
def test_home():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json() == {
        "message": "Welcome to ImmerseED!"
    }


# Test the health check
def test_health():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "healthy"
    }


# Test the lessons endpoint
def test_get_lessons():
    response = client.get("/lessons/")

    assert response.status_code == 200

    lessons = response.json()

    assert isinstance(lessons, list)
    assert len(lessons) == 2

    lessons_by_id = {lesson["id"]: lesson for lesson in lessons}

    assert lessons_by_id[1]["title"] == "Animal Cell"
    assert lessons_by_id[1]["quiz_id"] == "animal-cell"
    assert lessons_by_id[2]["title"] == "Plant Cell"
    assert lessons_by_id[2]["quiz_id"] == "plant-cell"

    for lesson in lessons:
        quiz_response = client.get(f"/quizzes/{lesson['quiz_id']}")
        assert quiz_response.status_code == 200
        assert quiz_response.json()["id"] == lesson["quiz_id"]


# Test an endpoint that does not exist
def test_invalid_route():
    response = client.get("/does-not-exist")

    assert response.status_code == 404


# These tests use a simulated client to send GET requests to our API endpoints
# They verify that each endpoint returns the expected HTTP status code and data