# News Articles Dashboard

## Overview

A responsive web application that displays a collection of news articles with filtering and sorting capabilities. This project showcases modern frontend development practices with a clean, user-friendly interface for browsing professional content.

## Features

- **Article Display**: Visual card-based layout with images, titles, excerpts, and metadata
- **Filtering**: Filter articles by category (Design, Technology, Company, etc.)
- **Sorting**: Sort by date (newest first) or read time
- **Featured Content**: Highlighted articles marked as "featured"
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop devices
- **Performance Optimized**: Fast loading with optimized images

## Technologies Used

- **Frontend**: React.js (with functional components and hooks)
- **Styling**: CSS Modules (or Tailwind CSS if applicable)
- **Data Management**: Local JSON data structure
- **Build Tool**: Vite (or Create-React-App if applicable)
- **Version Control**: Git

## Installation

1. Clone the repository:
   ```bash
   git clone git@github.com:Kenneth732/drcodewell.git
   ```

2. Navigate to the project directory:
   ```bash
   cd ndrcodewell
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser to:
   ```
   http://localhost:3000
   ```

## Project Structure

```
/src
|-- /components
|   |-- ArticleCard.jsx
|   |-- FilterBar.jsx
|   |-- Header.jsx
|   |-- FeaturedArticle.jsx
|-- /data
|   |-- newsItems.js
|-- /styles
|   |-- App.module.css
|   |-- [component].module.css
|-- App.jsx
|-- main.jsx
```

## Data Structure

The application uses the following data structure for articles:

```javascript
{
  id: Number,
  title: String,
  excerpt: String,
  date: String (YYYY-MM-DD),
  readTime: String,
  category: String,
  image: String (URL),
  featured: Boolean (optional)
}
```

## Available Scripts

- `npm run dev`: Starts the development server
- `npm run build`: Builds the app for production
- `npm run lint`: Runs ESLint for code quality checks
- `npm run preview`: Previews the production build locally

## Customization

To modify the content:
1. Edit the `newsItems.js` file in the data directory
2. Add/remove articles following the same structure
3. Update categories as needed

To change styling:
1. Modify the CSS Module files
2. Update color variables in the root styles

## Contributing

Contributions are welcome. Please fork the repository and submit a pull request with your changes.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.