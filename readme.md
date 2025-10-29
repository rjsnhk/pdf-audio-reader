
```markdown
# 🎧 PDF Audio Reader App

This project allows you to **upload a PDF file**, **extract its text**, and then **listen to it as audio** directly in your browser.  
It’s built with a **simple frontend (HTML, CSS, JS)** and a **Flask backend (Python)** for PDF processing.

---

## 🧱 Project Structure

```

pdf-audio-reader/
│
├── backend/
│   ├── app.py                # Flask server for PDF upload & text extraction
│   ├── requirements.txt      # Python dependencies
│   └── uploads/              # Uploaded PDF files (auto-created)
│
└── frontend/
├── index.html            # UI for uploading and listening
├── style.css             # Frontend styling
└── script.js             # Logic for upload & audio reading

````

---

## ⚙️ Backend Setup (Flask)

### 🪶 Step 1: Navigate to backend folder
```bash
cd pdf-audio-reader/backend
````

### 🐍 Step 2: Create & activate virtual environment

```bash
python -m venv venv
```

**Activate it:**

* 🪟 **Windows:**

  ```bash
  venv\Scripts\activate
  ```
* 🐧 **Linux/Mac:**

  ```bash
  source venv/bin/activate
  ```

### 📦 Step 3: Install dependencies

```bash
pip install -r requirements.txt
```

### 🚀 Step 4: Run the Flask server

```bash
python app.py
```

The backend will start on **[http://localhost:5000](http://localhost:5000)**

---

## 💻 Frontend Setup

### 🌐 Step 1: Open a new terminal & go to the frontend folder

```bash
cd pdf-audio-reader/frontend
```

### 🌍 Step 2: Start a local server

```bash
python3 -m http.server 8000
```

Now open your browser and visit:
👉 [http://localhost:8000](http://localhost:8000)

---

## 🧠 How It Works

1. Upload a `.pdf` file using the input form.
2. The file is sent to Flask (`/upload` endpoint).
3. Flask extracts text using **PyPDF2**.
4. The text is displayed in the browser.
5. Click **Play** to hear the text read aloud (via browser SpeechSynthesis API).

---

## ⚠️ Notes

* Works best with **text-based PDFs** (not scanned images).
* If you upload a scanned or image-only PDF, the backend will return
  `"No extractable text found in PDF"`.

🧩 *(OCR support can be added later using pytesseract if needed.)*

---

## 🛠️ Requirements

* Python 3.8+
* Flask
* Flask-CORS
* PyPDF2

---

## 🏁 Example Usage

1. Run backend → `python app.py`
2. Run frontend → `python3 -m http.server 8000`
3. Open → [http://localhost:8000](http://localhost:8000)
4. Upload your PDF → See text → Click **Play** 🎵

---

## 🧑‍💻 Author

**Rajesh Nahak**
🚀 Simple, powerful, and open-source — for learning and fun!

```

---

Would you like me to include the **`requirements.txt`** content too (so it works directly when someone installs dependencies)?
```
