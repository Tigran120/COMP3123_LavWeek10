# COMP3123 Lab Week 10 - React Data Entry Form

This project is a React application that implements a data entry form with form validation and data display functionality.

## Features

- Data entry form with the following fields:
  - Email
  - Full Name
  - Address
  - Address 2 (optional)
  - City
  - Province (dropdown with Canadian provinces)
  - Postal Code
  - Terms & Conditions checkbox
- Form submission displays entered data in a formatted result box
- Responsive design with green-themed styling

## Getting Started

### Prerequisites

- Node.js and npm installed on your machine

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Tigran120/COMP3123_LavWeek10.git
cd COMP3123_LavWeek10
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Project Structure

```
labweek10/
├── public/
├── src/
│   ├── components/
│   │   ├── DataForm.js
│   │   ├── DataForm.css
│   │   └── ResultBox.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## Technologies Used

- React
- CSS3
- HTML5

## Author

Tigran Khachaturyan

## License

This project is for educational purposes.
