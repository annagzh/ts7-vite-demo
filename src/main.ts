import './style.css'
import { setupCounter } from './counter.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<main class="simple">
  <h1>Hello from TypeScript 7</h1>
  <p>Built with <code>typescript@7.0.2</code> (native compiler) + Vite, deployed on Vercel.</p>
  <button id="counter" type="button" class="counter"></button>
</main>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
