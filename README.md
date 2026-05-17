# Vapi Frontend

A modern, feature-rich frontend application for the Vapi Voice API.

## 🎯 Features

- ✅ **Voice Call Interface** - Start and end calls with a single click
- 📝 **Live Transcript** - Real-time speech-to-text transcription
- ⏱️ **Call Duration Tracking** - Monitor call length in real-time
- 📞 **Call History** - View all previous calls with timestamps and transcripts
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⚡ **Real-time Updates** - Instant status updates and message handling

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/saidhyan0001-coder/vapi-frontend.git
cd vapi-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## 📋 Environment Setup

Create a `.env` file in the root directory:

```env
VITE_VAPI_API_KEY=your_api_key_here
```

Or use the provided `.env.example` as a template.

## 🏗️ Project Structure

```
vapi-frontend/
├── src/
│   ├── components/
│   │   ├── VapiClient.jsx       # Main voice call component
│   │   ├── VapiClient.css       # Voice client styles
│   │   ├── CallHistory.jsx      # Call history display
│   │   └── CallHistory.css      # History styles
│   ├── styles/
│   │   └── main.css             # Global styles
│   ├── App.jsx                  # Main application component
│   ├── App.css                  # App styles
│   └── main.jsx                 # Application entry point
├── index.html                   # HTML template
├── vite.config.js               # Vite configuration
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

## 🎮 Usage

### Starting a Call
1. Click the "📞 Start Call" button
2. Allow microphone permissions when prompted
3. The call status indicator will turn green
4. Speak naturally - your speech will be transcribed in real-time

### Ending a Call
1. Click the "📞 End Call" button
2. The call will terminate and be added to your call history

### Viewing Call History
1. Navigate to the "Call History" tab
2. View all previous calls with:
   - Timestamp
   - Duration
   - Transcript

## 🔧 Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot module reloading.

### Production Build
```bash
npm run build
```
Builds the application for production.

### Preview Build
```bash
npm run preview
```
Preview the production build locally.

## 📚 Dependencies

- **React 18.2** - UI framework
- **Vite 5** - Build tool and dev server
- **@vapi-ai/web** - Vapi JavaScript SDK
- **Axios** - HTTP client (for future API calls)

## 🎨 Customization

### Colors
Modify the gradient in `src/App.css` and component CSS files:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### API Key
Update the `API_KEY` constant in `src/components/VapiClient.jsx`

## 🐛 Troubleshooting

### Microphone Not Working
- Check browser permissions for microphone access
- Ensure microphone is not in use by another application
- Try refreshing the page

### API Connection Issues
- Verify your API key is correct
- Check network connectivity
- Review browser console for detailed error messages

### Call Not Starting
- Check if Vapi SDK is properly initialized
- Verify API key is valid
- Check browser console for error logs

## 📞 Support

For issues and questions, please refer to:
- [Vapi Documentation](https://docs.vapi.ai/)
- [Vapi GitHub](https://github.com/VapiAI)

## 📄 License

MIT License - feel free to use this project for personal and commercial purposes.

## 🙏 Credits

Built with ❤️ using React and Vapi Voice API
