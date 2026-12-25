
from pathlib import Path

from dotenv import load_dotenv
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_groq import ChatGroq

from fastapi import FastAPI, Request, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from pydantic import BaseModel


# Project Paths
BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR.parent / "frontend"

load_dotenv(BASE_DIR / ".env")


# FastAPI App
app = FastAPI(title="AI Email Writer")


# Frontend Setup
app.mount(
    "/static",
    StaticFiles(directory=str(FRONTEND_DIR)),
    name="static"
)

templates = Jinja2Templates(
    directory=str(FRONTEND_DIR)
)


# LLM Model
model = ChatGroq(
    model="openai/gpt-oss-20b",
    temperature=0.8
)


# Prompt Template
prompt = PromptTemplate(
    template="""
You are a professional AI Email Writer.

Write a professional email based on the user request.

User Request: {user_input}

Tone: {tone}
Length: {length}

Include:
- Subject
- Greeting
- Email Body
- Closing

Return only the generated email.
""",
    input_variables=[
        "user_input",
        "tone",
        "length"
    ]
)


# LangChain
parser = StrOutputParser()

chain = prompt | model | parser


# Request Model
class EmailRequest(BaseModel):

    user_input: str
    tone: str = "Formal"
    length: str = "Medium"


# Home Route
@app.get("/")
def home(request: Request):

    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={"request": request}
    )


# Generate Email API
@app.post("/generate-email")
def generate_email(data: EmailRequest):

    try:

        result = chain.invoke({
            "user_input": data.user_input,
            "tone": data.tone,
            "length": data.length
        })

        return {
            "generated_email": result
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=f"Email generation failed: {str(e)}"
        )










