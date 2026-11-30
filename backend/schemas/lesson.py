from pydantic import BaseModel, ConfigDict, Field


class LessonCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    subject: str = Field(min_length=1, max_length=100)
    grade_level: int = Field(ge=1, le=12)
    description: str = Field(min_length=1)
    content: str = Field(min_length=1)
    model_url: str | None = Field(default=None, max_length=500)
    is_published: bool = False


class LessonResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    subject: str
    grade_level: int
    description: str
    content: str
    model_url: str | None
    is_published: bool
