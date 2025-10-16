# GitHub Repository Search Application

A React-based web application that allows users to search GitHub repositories using keywords with pagination and error handling.

## Features

- **Repository Search**: Search GitHub repositories using keywords
- **Pagination**: Navigate through search results with Previous/Next buttons
- **Error Handling**: Displays user-friendly error messages for API failures
- **Repository Details**: Shows repository name, description, stars, forks, and primary language
- **Responsive Design**: Clean, GitHub-inspired UI that works on different screen sizes

## Technology Stack

- **Frontend**: React.js 18
- **API**: GitHub REST API v3
- **Styling**: CSS3
- **Build Tool**: Create React App

## Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd github-repo-search
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## Usage

1. Enter a search keyword in the search input field
2. Click "Search" or press Enter to search repositories
3. Browse through the results showing repository details
4. Use "Previous" and "Next" buttons to navigate through pages
5. Click on repository names to open them in GitHub (new tab)

## API Integration

The application uses the GitHub Search API:
- **Endpoint**: `https://api.github.com/search/repositories`
- **Rate Limit**: 60 requests per hour for unauthenticated requests
- **Results per page**: 10 repositories

## Project Structure

```
github-repo-search/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main application component
│   ├── App.css         # Application styles
│   └── index.js        # React entry point
├── package.json        # Dependencies and scripts
└── README.md          # This file
```

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Future Enhancements

- Sorting options (stars, forks, updated date)
- Advanced filtering (language, size, license)
- Repository bookmarking
- Dark mode theme
- Search history

## Author

Ssessanga Jim Edward - AIBOS Take-Home Assignment