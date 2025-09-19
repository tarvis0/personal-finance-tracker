# Personal Finance Tracker

A comprehensive web-based personal finance management application built with vanilla JavaScript, HTML5, and CSS3. This application helps users track expenses, manage budgets, and visualize spending patterns through interactive dashboards and reports.

## Features

### Core Functionality
- **Expense Tracking**: Add, view, and delete income and expense transactions
- **Budget Management**: Set monthly budgets for different spending categories
- **Data Visualization**: Interactive charts showing spending patterns and trends
- **Financial Reports**: Generate detailed reports for various time periods
- **Search and Filter**: Find specific transactions by description or category

### User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Intuitive Navigation**: Tab-based interface for easy access to different features
- **Real-time Updates**: Dashboard automatically updates when new data is added
- **Interactive Charts**: Powered by Chart.js for engaging data visualization

### Data Management
- **Local Storage**: All data persists locally in the browser
- **Sample Data**: Includes demonstration transactions and budgets
- **Data Validation**: Form validation ensures accurate data entry
- **Export Ready**: Structured data format ready for future export features

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js library for data visualization
- **Storage**: Browser Local Storage API
- **Design**: CSS Grid and Flexbox for responsive layouts
- **Architecture**: Object-oriented JavaScript with modular design

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server or installation required

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start tracking your finances immediately

### File Structure
```
personal-finance-tracker/
├── index.html          # Main application page
├── style.css           # Application styles and responsive design
├── script.js           # Core application logic and functionality
└── README.md           # Project documentation
```

## Usage

### Adding Transactions
1. Navigate to the "Transactions" tab
2. Click "Add Transaction" button
3. Fill in transaction details (type, amount, category, description, date)
4. Click "Add Transaction" to save

### Setting Budgets
1. Go to the "Budgets" tab
2. Click "Set Budget" button
3. Select category and enter monthly budget amount
4. Click "Set Budget" to save

### Viewing Reports
1. Access the "Reports" tab
2. Select desired time period from dropdown
3. Click "Generate Report" to view financial summary

### Dashboard Overview
The dashboard provides a quick overview of your financial status including:
- Total balance calculation
- Monthly income and expenses
- Budget remaining amounts
- Visual charts for spending analysis

## Features in Detail

### Transaction Management
- Support for both income and expense transactions
- Eight predefined categories for easy organization
- Date-based transaction recording
- Search functionality across descriptions and categories
- Category-based filtering for focused analysis

### Budget Tracking
- Monthly budget setting for each spending category
- Visual progress bars showing budget utilization
- Color-coded indicators for budget status
- Over-budget alerts and remaining amount displays
- Automatic budget vs. actual spending comparisons

### Data Visualization
- **Category Chart**: Doughnut chart showing expense distribution
- **Trend Chart**: Line graph displaying income vs. expenses over time
- **Budget Progress**: Visual progress bars for each category
- **Report Charts**: Comprehensive visual summaries for selected periods

### Responsive Design
- Mobile-first design approach
- Flexible grid layouts adapt to screen sizes
- Touch-friendly interface elements
- Optimized performance across devices

## Data Categories

The application supports eight spending categories:
- Food & Dining
- Transportation
- Shopping
- Entertainment
- Bills & Utilities
- Healthcare
- Education
- Other

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Future Enhancements

Potential areas for expansion:
- Data export functionality (CSV, PDF)
- Multi-currency support
- Bank account integration
- Advanced analytics and insights
- Cloud synchronization
- Multi-user support

## Development Notes

### Code Organization
The application follows object-oriented principles with the main `FinanceTracker` class handling all core functionality. Methods are organized by feature area for maintainability.

### Data Structure
Transactions and budgets are stored as JSON objects in localStorage, making the data easily portable and extensible.

### Performance Considerations
- Efficient DOM manipulation to minimize reflows
- Chart caching to prevent unnecessary re-rendering
- Optimized event listeners for responsive interactions

## Contributing

This project serves as a portfolio demonstration. For suggestions or improvements, please review the code structure and implementation patterns used throughout the application.

## License

This project is created for educational and portfolio purposes.