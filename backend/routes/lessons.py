from fastapi import APIRouter, HTTPException

router = APIRouter(
    prefix="/lessons",
    tags=["Lessons"]
)

LESSONS = {
    1: {
        "id": 1,
        "title": "Animal Cell",
        "subject": "Biology",
        "quiz_id": "animal-cell"
    },
    2: {
        "id": 2,
        "title": "Plant Cell",
        "subject": "Biology",
        "quiz_id": "plant-cell"
    }
}


@router.get("/")
def get_lessons():
    return list(LESSONS.values())


@router.get("/{lesson_id}")
def get_lesson(lesson_id: int):
    lesson = LESSONS.get(lesson_id)

    if lesson is None:
        raise HTTPException(
            status_code=404,
            detail="Lesson not found"
        )

    return lesson