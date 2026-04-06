# Counter App

A simple JavaScript counter web application.

## Features

- Increment / decrement counter with clamping at ±100
- Visual colour feedback (green = positive, red = negative)
- Reset to zero

## Getting Started

Open `index.html` directly in a browser — no build step required.

### With Docker

```bash
docker build -t js-counter-app .
docker run -p 8080:80 js-counter-app
# Open http://localhost:8080
```

## Development

```bash
npm install          # install dev dependencies
npm test             # run tests with coverage
npm run lint         # check for linting errors
npm run lint:fix     # auto-fix linting errors
npm run format       # format all files with Prettier
npm run format:check # check formatting without writing
```

## Project Structure

```
├── index.html        # App entry point
├── style.css         # Styles
├── app.js            # Counter logic
├── tests/            # Jest test suite
├── .github/          # CI, Dependabot, PR/issue templates
├── Dockerfile        # nginx-based container
└── package.json
```

## License

MIT
