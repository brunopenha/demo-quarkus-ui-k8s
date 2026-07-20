import './style.css'
import { buildApiUrl, defaultApiBaseUrl } from './api.js'

const configuredApiBaseUrl = localStorage.getItem('greeting-api-base-url') || defaultApiBaseUrl

document.querySelector('#app').innerHTML = `
  <main class="shell">
    <section class="hero">
      <p class="eyebrow">demo-quarkus-k8s</p>
      <h1>Greeting service demo</h1>
      <p class="summary">Call the endpoints exposed by <code>GreetingResource</code> from this Quinoa UI.</p>
    </section>

    <section class="panel" aria-labelledby="connection-title">
      <h2 id="connection-title">Service connection</h2>
      <label for="api-base-url">API base URL</label>
      <div class="inline-form">
        <input id="api-base-url" type="text" value="${configuredApiBaseUrl}" />
        <button id="save-api-base-url" type="button">Save</button>
      </div>
    </section>

    <section class="grid">
      <article class="panel">
        <div class="panel-heading">
          <h2>Hello</h2>
          <code>GET /hello</code>
        </div>
        <button id="load-hello" type="button">Load greeting</button>
        <output id="hello-result" class="result">Waiting for request.</output>
      </article>

      <article class="panel">
        <div class="panel-heading">
          <h2>Prime check</h2>
          <code>GET /prime/{number}</code>
        </div>
        <label for="prime-number">Number</label>
        <div class="inline-form">
          <input id="prime-number" type="number" min="1" step="1" value="17" />
          <button id="check-prime" type="button">Check</button>
        </div>
        <output id="prime-result" class="result">Waiting for request.</output>
      </article>
    </section>
  </main>
`

const apiBaseUrlInput = document.querySelector('#api-base-url')
const helloResult = document.querySelector('#hello-result')
const primeResult = document.querySelector('#prime-result')

function apiUrl(path) {
  return buildApiUrl(apiBaseUrlInput.value, path)
}

async function loadText(path) {
  const response = await fetch(apiUrl(path))
  const text = await response.text()

  if (!response.ok) {
    throw new Error(text || `Request failed with status ${response.status}`)
  }

  return text
}

document.querySelector('#save-api-base-url').addEventListener('click', () => {
  localStorage.setItem('greeting-api-base-url', apiBaseUrlInput.value)
})

document.querySelector('#load-hello').addEventListener('click', async () => {
  helloResult.textContent = 'Loading...'

  try {
    helloResult.textContent = await loadText('/hello')
  } catch (error) {
    helloResult.textContent = error.message
  }
})

document.querySelector('#check-prime').addEventListener('click', async () => {
  const number = document.querySelector('#prime-number').value
  primeResult.textContent = 'Loading...'

  try {
    primeResult.textContent = await loadText(`/prime/${number}`)
  } catch (error) {
    primeResult.textContent = error.message
  }
})
