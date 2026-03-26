
# Calculator

A simple, functional calculator built with vanilla HTML, CSS, and JavaScript. This project demonstrates fundamental web development skills including DOM manipulation, event handling, and mathematical expression evaluation.

## Features

- ✨ **Basic Operations**: Addition, subtraction, multiplication, and division
- 🔢 **Decimal Support**: Perform calculations with decimal numbers
- 🗑️ **Delete Function**: Remove the last character from the display
- 🔄 **Clear Function**: Reset the calculator to its initial state
- ⚖️ **Order of Operations**: Respects PEMDAS (multiplication/division before addition/subtraction)
- 🎨 **Clean UI**: Intuitive button layout with visual feedback

## How to Use

1. Open `index.html` in your web browser
2. Click number buttons to enter values
3. Click operator buttons (+, -, ×, ÷) to perform operations
4. Click the `=` button to calculate the result
5. Use `⌫` to delete the last character
6. Use `AC` to clear everything and start fresh

## Keyboard Support

While the current version uses mouse clicks, here are suggestions for enhancement:
- Number keys (0-9) for number input
- `+`, `-`, `*`, `/` for operators
- `Enter` or `=` to evaluate
- `Backspace` to delete

## File Structure

```
calculator/
├── index.html      # HTML structure
├── style.css       # Styling and layout
├── script.js       # JavaScript logic and event handlers
└── README.md       # Project documentation
```

## Technical Details

### Key Functions

- **evaluate()**: Parses and calculates the mathematical expression
  - Replaces display symbols (×, ÷) with actual operators (*, /)
  - Respects order of operations using repeated regex replacements
  - Handles decimal numbers

- **add(), subtract(), multiply(), divide()**: Basic arithmetic operations

- **Event Listeners**: 
  - Number buttons: Append digits to display
  - Operator buttons: Add operators and handle replacements
  - Decimal button: Add decimal point (prevents duplicates)
  - Clear button: Reset calculator
  - Delete button: Remove last character
  - Equals button: Evaluate the expression

### Expression Evaluation

The calculator uses regex-based expression parsing:
1. Handles multiplication and division first (left to right)
2. Then handles addition and subtraction (left to right)
3. Supports decimal numbers

Example: `2 + 3 × 4` = `14` (not 20)

## Future Enhancements

- [ ] Keyboard input support
- [ ] Keyboard shortcuts (Enter, Backspace, Escape for clear)
- [ ] Calculation history
- [ ] Advanced operations (square root, percentage, power)
- [ ] Dark mode toggle
- [ ] Mobile responsiveness improvements
- [ ] Error handling for edge cases
- [ ] Previous result memory (M+, M-, MR)

## Browser Compatibility

Works on all modern browsers that support:
- ES6 JavaScript
- CSS Grid/Flexbox
- DOM API

## Author

Created as part of The Odin Project curriculum.
