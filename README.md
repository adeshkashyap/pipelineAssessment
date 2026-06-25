# Pipeline Assessment

A full-stack application with a React frontend and Python backend for creating and managing data processing pipelines.

## Project Structure

```
├── frontend/          # React application for pipeline visualization
├── backend/           # Python backend API
└── README.md         # This file
```

## Frontend

The frontend is built with React and provides a drag-and-drop interface for creating data processing pipelines.

### Features
- Drag and drop node-based pipeline builder
- Multiple node types (Input, Output, LLM, Text, etc.)
- Real-time pipeline visualization
- Node configuration and connection management

### Setup
```bash
cd frontend
npm install
npm start
```

## Backend

The backend provides API endpoints for pipeline processing and management.

### Setup
```bash
cd backend
# Install dependencies (requirements.txt recommended)
python main.py
```

## Getting Started

1. Start the backend server:
   ```bash
   cd backend
   python main.py
   ```

2. In a new terminal, start the frontend:
   ```bash
   cd frontend
   npm start
   ```

3. Open your browser to `http://localhost:3000`

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.