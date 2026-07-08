# Commit Intelligence Analyzer

This project is a placeholder for a full-stack application designed to analyze commit details and generate an impact assessment report.

## Project Structure

- `/backend`: A Node.js and Express server to handle the analysis logic.
- `/frontend`: A React application for the user interface.

## Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.
- A simple HTTP server to serve the frontend. If you have Node.js, you can use `serve` (`npm install -g serve`).

## How to Run

### 1. Run the Backend

1.  **Configure API Key:**
    -   In the `backend` directory, you will find a `.env` file.
    -   Open this file and replace `YOUR_API_KEY` with your actual Google AI API key.

2.  **Install Dependencies:**
    -   Navigate to the `backend` directory:
        ```sh
        cd commit-analyzer/backend
        ```
    -   Install the required Node.js packages:
        ```sh
        npm install
        ```

3.  **Start the Server:**
    -   From the `backend` directory, run:
        ```sh
        node index.js
        ```
    -   The backend will be running at `http://localhost:3001`.

### 2. Run the Frontend

*Note: This frontend runs without a build step. It uses libraries loaded from a CDN.*

1.  **Navigate to the `frontend` directory:**
    ```sh
    cd commit-analyzer/frontend
    ```

2.  **Serve the `index.html` file on port 3002:**
    -   The following commands will first kill any process currently using port 3002 and then start a new server.
    -   If you have Python installed, you can run:
        ```sh
        kill $(lsof -t -i:3002) || true; python -m http.server 3002
        ```
    -   If you have `serve` installed (`npm install -g serve`), you can run:
        ```sh
        kill $(lsof -t -i:3002) || true; serve -s -l 3002
        ```

3.  **Open the Application:**
    -   Open your browser and navigate to `http://localhost:3002`.

## How to Use

1.  Open the application in your browser.
2.  Paste the full commit details (commit message, author, diff, etc.) into the text area.
3.  Click the "Analyze" button.
4.  The analysis report from the backend will be displayed below the button.
