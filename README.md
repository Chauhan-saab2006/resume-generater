# Resume Generator

A modern, web-based resume generator that allows you to create professional resumes with real-time preview and multiple export options.

## Features

- **Real-time Preview**: See your resume update instantly as you type
- **Local Storage**: Your data is automatically saved in your browser
- **Multiple Export Options**:
  - Export to PDF (using html2pdf.js)
  - Export to Markdown (.md) format
- **Dynamic Form Elements**: Add multiple skills, experiences, and education entries
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface with gradient background

## Usage

1. Open `index.html` in your web browser
2. Fill out the form sections:
   - **Personal Information**: Name, email, phone, location, LinkedIn, and summary
   - **Skills**: Add multiple skills with the "Add Skill" button
   - **Experience**: Add work experience with job title, company, location, duration, and description
   - **Education**: Add education details with degree, institution, location, graduation date, and details

3. Watch the **Preview** section update in real-time as you type
4. Use the export buttons to download your resume:
   - **Export to PDF**: Downloads a professionally formatted PDF file
   - **Export .md**: Downloads a Markdown file for use in other platforms

## Technical Details

### Built With
- **HTML5**: Semantic structure and form elements
- **CSS3**: Modern styling with gradients, flexbox, and grid layout
- **JavaScript**: Dynamic functionality and data handling
- **External Libraries**:
  - [jsPDF](https://github.com/parallax/jsPDF): PDF generation
  - [html2pdf.js](https://github.com/eKoopmans/html2pdf.js): HTML to PDF conversion

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

### Data Storage
- Uses browser's localStorage to persist your resume data
- Data is automatically saved as you type
- No server-side storage - your data stays on your device

## File Structure

```
resume-generator/
├── index.html          # Main HTML file
├── index.js           # JavaScript functionality
├── index.css          # Styles and responsive design
└── README.md          # This file
```

## Setup

No installation required! Simply:

1. Download or clone the project files
2. Open `index.html` in your web browser
3. Start creating your resume

### For Development
If you want to modify the code:
- Edit `index.html` for structure changes
- Modify `index.css` for styling changes
- Update `index.js` for functionality changes

## Features in Detail

### Real-time Preview
The preview section automatically converts your input into a professional resume format using markdown-like syntax that's rendered as HTML.

### Export Options
- **PDF Export**: Creates a print-ready PDF document with proper formatting
- **Markdown Export**: Generates a .md file that can be used on platforms like GitHub, GitLab, or converted to other formats

### Responsive Design
The application adapts to different screen sizes:
- Desktop: Two-column layout (form + preview)
- Mobile: Single-column layout for better usability

## Contributing

Feel free to fork this project and submit pull requests for:
- Additional resume sections
- Improved styling
- New export formats
- Bug fixes

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have suggestions for improvements, please create an issue in the project repository.
