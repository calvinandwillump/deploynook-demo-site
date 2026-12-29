# DeployNook demo site

A React page with no server. DeployNook recognises it as a **Vite** site because it has a `build` script
and the `vite` package but no `start` script. It is built once, and nginx serves the files.

To run it on your computer: `npm install`, then `npm run dev`.
