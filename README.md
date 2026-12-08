# Interlink-FE
Interlink Frontend is the client-facing web app for Interlink, a cryptocurrency investment platform. Built with React.js and Tailwind CSS, it offers a fast, responsive interface for creating accounts, funding wallets, browsing investment plans, tracking portfolio performance in real time, and managing deposits and withdrawals on any device
# Interlink Frontend

Interlink Frontend is the client-facing web app for **Interlink**, a cryptocurrency investment platform. Built with **React.js** and **Tailwind CSS**, it offers a fast, responsive interface for creating accounts, funding wallets, browsing investment plans, tracking portfolio performance in real time, and managing deposits and withdrawals on any device.

## Features

- **Authentication**: sign up, log in, and manage your account securely
- **Wallet funding**: deposit crypto into your Interlink wallet
- **Investment plans**: browse and choose from available plans
- **Portfolio tracking**: monitor balances, earnings, and performance in real time
- **Deposits and withdrawals**: submit requests and view transaction history
- **Responsive design**: works smoothly on desktop, tablet, and mobile

## Tech Stack

- [React.js](https://react.dev/): UI library
- [Tailwind CSS](https://tailwindcss.com/): utility-first styling

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/interlink-frontend.git

# Move into the project folder
cd interlink-frontend

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the project root and add your configuration:

```env
REACT_APP_API_URL=https://your-api-url.com
```

> Use the `VITE_` prefix instead of `REACT_APP_` if the project is built with Vite.

### Run the Development Server

```bash
npm start
```

The app will be available at `http://localhost:3000` (or the port shown in your terminal).

### Build for Production

```bash
npm run build
```

## Project Structure

```
interlink-frontend/
├── public/          # Static assets
├── src/
│   ├── assets/      # Images, icons, fonts
│   ├── components/  # Reusable UI components
│   ├── pages/       # Application pages
│   ├── services/    # API calls
│   └── App.js       # Root component
├── tailwind.config.js
└── package.json
```

> Adjust this section to match your actual folder layout.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

## License

This project is licensed under the [MIT License](LICENSE).
