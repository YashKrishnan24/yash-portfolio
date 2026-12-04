# Yash Krishnan | Developer Portfolio

I’m a B.Tech Computer Science student at DIT University in Dehradun. This portfolio brings together my software projects, my full-stack development experience at Plan India, and my life outside code as a university cricket captain.

## Featured projects

| Project | What it does |
| --- | --- |
| [FlowSense](https://github.com/YashKrishnan24/FlowSense_AI) | Turns a UI screenshot into a structured usability audit with prioritized findings and a downloadable report. |
| [StockPilot](https://github.com/YashKrishnan24/StockPilot) | Brings stock, orders, and supplier records into one inventory management application. |
| [Gesture OS](https://github.com/YashKrishnan24/Gesture_OS) | Recognizes custom hand gestures and maps them to Windows actions. |

## About the site

Built with React, Vite, Tailwind CSS, and Framer Motion. Visitors can swipe through the project gallery, explore engineering decisions, and preview or download my résumé.

## Run locally

Install Node.js 22 LTS and npm. From the folder containing `package.json`, run

```sh
npm ci
npx vite
```

Open the local URL printed in the terminal. To test the production build, run

```sh
npm run build
npx vite preview
```

## Deploy on Vercel

Import the GitHub repository into Vercel and select the **Vite** preset. Use the repository root as the root directory, `npm run build` as the build command, and `dist` as the output directory. The portfolio builds without environment variables.

## Edit the content

- `src/data.js` contains project descriptions, links, and technology groups.
- `src/main.jsx` contains the homepage introduction and project gallery.
- `src/Personal.jsx` contains my background, contact details, and footer.
- `public/` contains the résumé PDF and its preview page and image.
