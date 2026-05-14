import google.generativeai as genai
from IPython.display import Markdown, display
from PIL import Image
import os

# Fetch API key from environment variable or use directly
API_KEY = os.getenv('GEMINI_API_KEY', 'AIzaSyBmBhLV1Wf4iC0ksouaiwOoXyvIsXySa-A')

genai.configure(api_key=API_KEY)

model = genai.GenerativeModel('gemini-flash-latest')

print("""
1. Simple Chatbot
2. Chatbot with Memory
3. AI Coding Assistant
4. AI Tutor
5. Stream Response Demo
6. Markdown Response Demo
7. Image Understanding
8. Text File Question Answering
9. Exit
""")

def simple_chatbot():

    while True:

        user_input = input("You: ")

        if user_input.lower() == "exit":
            break

        response = model.generate_content(user_input)

        print("\nBot:")
        print(response.text)
        print()

def memory_chatbot():

    chat = model.start_chat(history=[])
   

    while True:

        user_input = input("You: ")

        if user_input.lower() == "exit":
            break

        response = chat.send_message(user_input)

        print("\nBot:")
        print(response.text)
        print()

def coding_assistant():

    chat = model.start_chat(history=[])

    while True:

        question = input("Coding Question: ")

        if question.lower() == "exit":
            break

        prompt = f"""
        You are an expert programming assistant.

        Explain clearly with examples and complete code.

        Question:
        {question}
        """

        response = chat.send_message(prompt)

        print("\nAI Response:\n")
        print(response.text)
        print()

def ai_tutor():

    chat = model.start_chat(history=[])

    while True:

        question = input("Student: ")

        if question.lower() == "exit":
            break

        prompt = f"""
        You are a friendly AI tutor.

        Explain concepts step-by-step for beginners.

        Question:
        {question}
        """

        response = chat.send_message(prompt)

        print("\nTutor:\n")
        print(response.text)
        print()

def stream_demo():

    prompt = input("Enter Prompt: ")

    response = model.generate_content(
        prompt,
        stream=True
    )

    print("\nStreaming Response:\n")

    for chunk in response:
        print(chunk.text, end="")

def markdown_demo():

    prompt = input("Enter Prompt: ")

    response = model.generate_content(prompt)

    display(Markdown(response.text))

def image_understanding():

    image_path = input("Enter Image Path: ")

    image = Image.open(image_path)

    prompt = input("Ask About Image: ")

    response = model.generate_content([
        prompt,
        image
    ])

    print("\nImage Analysis:\n")
    print(response.text)

def file_qa():

    file_path = input("Enter Text File Path: ")

    with open(file_path, "r", encoding="utf-8") as file:
        document_text = file.read()

    question = input("Ask Question From File: ")

    prompt = f"""
    Answer the question using the document below.

    DOCUMENT:
    {document_text}

    QUESTION:
    {question}
    """

    response = model.generate_content(prompt)

    print("\nAnswer:\n")
    print(response.text)

while True:

    choice = input("\nEnter Your Choice: ")

    if choice == "1":
        simple_chatbot()

    elif choice == "2":
        memory_chatbot()

    elif choice == "3":
        coding_assistant()

    elif choice == "4":
        ai_tutor()

    elif choice == "5":
        stream_demo()

    elif choice == "6":
        markdown_demo()

    elif choice == "7":
        image_understanding()

    elif choice == "8":
        file_qa()

    elif choice == "9":
        print("\nProgram Ended")
        break

    else:
        print("Invalid Choice")
