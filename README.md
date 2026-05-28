# University Finder App

A simple web application that fetches and displays university data using a public API. Built using HTML, CSS, and JavaScript with Axios for API requests.

---

## Live API Used

This project uses the following API:

- http://universities.hipolabs.com/search

---

## Features

- Search universities by country name
- Displays university name and domain
- Special search for India with state filtering
- Dynamic DOM rendering
- Real-time API data fetching

---

## Technologies Used

- HTML
- CSS
- JavaScript (ES6)
- Axios (for API requests)

---

## How It Works

1. User enters a country name
2. App fetches university data from API
3. Results are displayed dynamically in a list
4. If user enters "india", an extra input appears for state filtering
5. Universities are filtered by state-province

---

## API Functionality

The app uses this endpoint:

```javascript id="api1"
http://universities.hipolabs.com/search?country=

##  Project Structure

project-folder/
│
├── index.html
├── app.js
└── README.md
```
---
## What I Learned

- Working with public APIs
- Using Axios for HTTP requests
- Handling async JavaScript
- DOM manipulation
- Event handling
- Dynamic UI updates

## Future Improvements
- Add search suggestions
- Improve UI design
- Add loading animation
- Handle invalid inputs better
- Add country dropdown list

## Author

**Priyam Singla**
