# ✨ AI Email Writer

### Turn Your Ideas Into Professional Emails With Generative AI

An AI-powered Email Writing Assistant that transforms simple instructions into clear, professional, and well-structured emails using Generative AI.

\<p align="center">
&#x20; \<a href="[https://email-writer-project.onrender.com](https://email-writer-project.onrender.com)">
&#x20;   \<img src="[https://img.shields.io/badge/🚀\_Live_Demo-Try_Now-6C3BFF?style=for-the-badge](https://img.shields.io/badge/🚀_Live_Demo-Try_Now-6C3BFF?style=for-the-badge)" alt="Live Demo">
&#x20; \</a>
&#x20; \<img src="[https://img.shields.io/badge/Python-3.13-blue?style=for-the-badge&logo=python&logoColor=white](https://img.shields.io/badge/Python-3.13-blue?style=for-the-badge\&logo=python\&logoColor=white)">
&#x20; \<img src="[https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge\&logo=fastapi\&logoColor=white)">
&#x20; \<img src="[https://img.shields.io/badge/GenAI-Groq-orange?style=for-the-badge](https://img.shields.io/badge/GenAI-Groq-orange?style=for-the-badge)">
\</p>

---

## 📸 Project Preview

\<p align="center">
&#x20; \<img src="screenshot.png" alt="AI Email Writer Application Preview" width="100%">
\</p>

\<p align="center">   \<b>Generate professional emails in seconds using AI.\</b> \</p>

## 🚀 Live Application

🌐 **Live Website:** [AI Email Writer](https://email-writer-project.onrender.com)

💻 **GitHub Repository:** [Email-Writer-project](https://github.com/JoyAnalytica/Email-Writer-project)

---

## ✨ Features

- 🤖 **AI-Powered Email Generation** — Generate emails from simple user instructions.
- 🎯 **Multiple Writing Tones** — Choose Formal, Friendly, and other available tones.
- 📏 **Adjustable Email Length** — Generate Short, Medium, or Long emails.
- 📋 **One-Click Copy** — Easily copy generated emails.
- 💡 **Example Prompts** — Try predefined prompts to get started quickly.
- 🎨 **Modern User Interface** — Clean, intuitive, and responsive design.
- ⚡ **Fast AI Responses** — Generate professional email drafts using an LLM.

## 🛠️ Tech Stack

| Technology   | Purpose                               |
| ------------ | ------------------------------------- |
| Python       | Backend Development                   |
| FastAPI      | REST API and Web Server               |
| LangChain    | LLM Integration and Prompt Processing |
| Groq         | Large Language Model API              |
| HTML5        | Web Structure                         |
| CSS3         | Styling and Responsive UI             |
| JavaScript   | Frontend Interactivity                |
| Render       | Cloud Deployment                      |
| Git & GitHub | Version Control and Hosting           |

## 🧠 How It Works

1. The user enters an email request or instruction.
2. Selects the desired tone and email length.
3. The frontend sends the request to the FastAPI backend.
4. LangChain processes the prompt and communicates with the Groq LLM.
5. The AI generates a professional email.
6. The generated email is displayed in the UI.
7. The user can copy the result instantly.

## 🏗️ Project Structure

```text
Email-Writer-project/
│
├── backend/
│   ├── main.py
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── requirements.txt
├── .gitignore
└── README.md
```

## ⚙️ Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/JoyAnalytica/Email-Writer-project.git
```

### 2. Navigate to Project Directory

```bash
cd Email-Writer-project
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder:

```env
GROQ_API_KEY=your_groq_api_key
```

Replace `your_groq_api_key` with your own API key.

### 5. Run the Application

```bash
uvicorn backend.main:app --reload
```

### 6. Open in Browser

Visit:

[http://127.0.0.1:8000](http://127.0.0.1:8000)

## 🔐 Environment Variables

| Variable       | Description                             |
| -------------- | --------------------------------------- |
| `GROQ_API_KEY` | API key required to access the Groq LLM |

**Important:** Never commit your `.env` file or expose your API key publicly.

## 🎯 Use Cases

- Professional business communication
- Job application emails
- Internship inquiries
- Leave request emails
- Interview follow-ups
- Client communication
- Academic and formal correspondence

## 👨‍💻 Developer

### JoyAnalytica

Building practical AI-powered applications and exploring Generative AI, Machine Learning, and Data Analytics.

🔗 [GitHub Profile](https://github.com/JoyAnalytica)

---

\<p align="center">
&#x20; ⭐ If you find this project useful, consider giving it a star on GitHub!
\</p>

\<p align="center">
&#x20; \<b>Built with ❤️ using Python, LangChain, FastAPI, and Generative AI.\</b>
\</p>
