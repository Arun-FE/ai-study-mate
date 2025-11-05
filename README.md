1. **Backend**


```bash
cd backend
python3 -m venv venv
source venv/bin/activate # or venv\Scripts\activate on Windows
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
python app.py
```


By default backend runs on port 5000.


2. **Frontend**


```bash
cd frontend
# if using npm
npm install
npm start
```


Open http://localhost:3000 in the browser.