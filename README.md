# 🧠 Emotion Detection using Bidirectional GRU

<p align="center">

  **An NLP-based Deep Learning Application for Emotion Classification**

  Built with TensorFlow, Bidirectional GRU, FastAPI and Python.

  [🚀 Live Demo](https://sentiment-analysis-bidirectional-gru.onrender.com/) • [📂 GitHub Repository](https://github.com/deepeshkumar81311/sentiment-analysis-bidirectional-gru)

</p>

---

## 📌 Overview

This project is an end-to-end **Natural Language Processing (NLP)** application that identifies the underlying emotion expressed in a text sentence using a **Bidirectional Gated Recurrent Unit (BiGRU)** deep learning model.

The application processes user input, performs text preprocessing, converts words into numerical sequences, and passes them through a trained BiGRU model to predict the most likely emotion.

Unlike traditional binary sentiment classification, this application recognizes six different emotional categories and provides a confidence score along with the probability distribution for each category.

## ✨ Features

- **Deep Learning Architecture:** Uses a Bidirectional GRU network to capture contextual information from both directions of a text sequence.
- **Six Emotion Categories:** Classifies text into sadness, joy, love, anger, fear, and surprise.
- **Text Preprocessing:** Performs lowercasing, special-character removal, and whitespace normalization.
- **Sequence Processing:** Uses tokenization and padding to convert text into fixed-length numerical sequences.
- **Confidence Scores:** Displays the predicted emotion and its associated confidence score.
- **Probability Distribution:** Provides probabilities for all six emotion categories.
- **REST API:** Integrates the trained model with a FastAPI backend.
- **Web Interface:** Allows users to enter text and receive emotion predictions.

## 🧠 Model Architecture

The project uses a **Bidirectional GRU (BiGRU)**, a recurrent neural network architecture designed to process sequential data.

A standard GRU processes a sequence in one direction, whereas a Bidirectional GRU processes the sequence in both forward and backward directions.

This enables the model to capture contextual relationships from both preceding and succeeding words, helping it understand the emotional meaning of a sentence.

### Prediction Pipeline

```text
          User Input Text
                 |
                 v
          Text Preprocessing
                 |
                 v
              Tokenizer
                 |
                 v
          Sequence Padding
                 |
                 v
       Bidirectional GRU Model
                 |
                 v
        Emotion Probabilities
                 |
                 v
        Predicted Emotion
                 |
                 v
          Web Interface
```

### Supported Emotion Categories

| Emotion | Description |
|---|---|
| 😢 Sadness | Expresses sadness or disappointment |
| 😄 Joy | Expresses happiness or excitement |
| ❤️ Love | Expresses affection or love |
| 😠 Anger | Expresses frustration or anger |
| 😨 Fear | Expresses fear or anxiety |
| 😲 Surprise | Expresses unexpected reactions |

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Core programming language |
| TensorFlow / Keras | Deep learning model development |
| Bidirectional GRU | Sequential text classification |
| NLP | Text preprocessing and tokenization |
| NumPy | Numerical computations |
| FastAPI | Backend API development |
| Pydantic | Request and response validation |
| Uvicorn | ASGI server |
| HTML, CSS, JavaScript | Frontend interface |
| Render | Application deployment |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
sentiment-analysis-bidirectional-gru/
│
├── Artifacts/
│   ├── BiGRU_Model.keras
│   └── tokenizer.pkl
│
├── static/
│   └── index.html
│
├── code.ipynb
│
├── main.py
│
├── requirements.txt
│
├── runtime.txt
│
└── README.md
```

### File Description

- `code.ipynb` – Notebook containing model development and experimentation.
- `Artifacts/BiGRU_Model.keras` – Trained Bidirectional GRU model.
- `Artifacts/tokenizer.pkl` – Saved tokenizer used during model training.
- `main.py` – FastAPI application handling preprocessing and predictions.
- `static/` – Frontend files for the web application.
- `requirements.txt` – Python dependencies.
- `runtime.txt` – Python runtime configuration for deployment.

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/deepeshkumar81311/sentiment-analysis-bidirectional-gru.git
```

### 2. Navigate to the Project Directory

```bash
cd sentiment-analysis-bidirectional-gru
```

### 3. Create a Virtual Environment

```bash
python -m venv .venv
```

Activate the environment:

**Windows:**

```bash
.venv\Scripts\activate
```

**Linux / macOS:**

```bash
source .venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the Application

```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

### 6. Open the Application

Visit:

```text
http://127.0.0.1:8000
```

The interactive API documentation is also available at:

```text
http://127.0.0.1:8000/docs
```

## 🔌 API Endpoints

The application provides the following REST API endpoints.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Serves the web interface |
| GET | `/health` | Checks server and model status |
| POST | `/predict` | Predicts the emotion of input text |

### Example Prediction Request

**Endpoint:**

```text
POST /predict
```

**Request Body:**

```json
{
    "text": "I am feeling very happy today!"
}
```

**Response Structure:**

```json
{
    "text": "I am feeling very happy today!",
    "predicted_emotion": "joy",
    "confidence": 0.95,
    "all_probabilites": {
        "sadness": 0.01,
        "joy": 0.95,
        "love": 0.02,
        "anger": 0.005,
        "fear": 0.005,
        "surprise": 0.01
    }
}
```

*Note: The numerical values above are illustrative and not measured model outputs.*

## 🚀 Deployment

The application is deployed using Render.

**Live Application:**  
https://sentiment-analysis-bidirectional-gru.onrender.com/

The deployment uses FastAPI with Uvicorn to serve the trained deep learning model and provide predictions through the web interface.

## 📚 Key Learnings

Through this project, I explored and implemented:

- Understanding recurrent neural networks and GRU architectures.
- Working with Bidirectional GRU for sequential text classification.
- Text preprocessing, tokenization and sequence padding.
- Saving and loading trained deep learning models.
- Integrating a trained ML/DL model with FastAPI.
- Building REST APIs for real-world machine learning applications.
- Deploying a deep learning application to a cloud platform.

## 🔮 Future Improvements

- Experiment with LSTM and Transformer-based architectures.
- Perform hyperparameter tuning to improve classification performance.
- Implement model evaluation using precision, recall, F1-score and confusion matrix.
- Improve text preprocessing and handle more complex linguistic patterns.
- Explore multilingual emotion classification.
- Add batch prediction and model monitoring capabilities.

## 👨‍💻 Author

**Deepesh Kumar**

Chemical Engineering Student | Machine Learning & Deep Learning Enthusiast

- GitHub: [@deepeshkumar81311](https://github.com/deepeshkumar81311)

---

⭐ If you find this project interesting, consider giving the repository a star!

