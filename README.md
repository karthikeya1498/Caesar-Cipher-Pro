# Caesar Cipher Pro

A premium, state-of-the-art Web Application for encrypting and decrypting text using the Caesar Cipher algorithm. Built entirely with modern web technologies (HTML, CSS, JavaScript) to deliver a fluid, high-end user experience without the need for any backend installation.

## Features

- **Stunning UI**: Employs Glassmorphism, deep color palettes, and Google's 'Outfit' typography for a modern, sleek aesthetic.
- **Fluid Gestures**: Horizontal scroll-snapping allows for smooth two-finger swipe navigation between features.
- **Real-Time Cryptography**: Encrypt or decrypt messages instantly as you type.
- **Interactive Wheel**: A dynamic CSS-animated cipher wheel visualizes the shift operation in real-time.
- **Advanced Tools**:
  - **Brute Force Analysis**: Instantly compute and display all 25 possible shifts.
  - **Frequency Analysis**: Automatically suggests the most likely shift key based on English language letter frequency.
  - **File Processing**: Drag and drop `.txt` files directly into the browser to encrypt/decrypt and download automatically.
- **Dark & Light Themes**: Seamlessly toggle between eye-friendly themes.

## How to Run

Because this is a purely client-side Web Application, there are no dependencies to install or servers to run!

1. Clone this repository or download the source code.
2. Open `index.html` in any modern web browser (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari).
3. At the login prompt, enter the default password: **`admin123`**

## Project Structure

- `index.html`: The core HTML structure housing the sliding pages layout and overlay logic.
- `styles.css`: All the styling rules, including Glassmorphism effects, flexbox layouts, animations, and themes.
- `script.js`: The cryptographic algorithms (Caesar logic, frequency counting) and DOM manipulation scripts.
- `history.txt` *(generated during use)*: A local log of operations performed (note: currently handled via UI logs in the web version).

## Technologies Used

- **HTML5**: Semantic structure.
- **CSS3**: Custom variables, Flexbox, Scroll-Snapping, Transforms, and Backdrop Filters.
- **JavaScript (ES6+)**: Event listeners, File API (FileReader), array manipulation, and DOM rendering.

## Author

Karthikeya1498
