import { useState } from 'react'
import { PrismLight as Highlighter } from 'react-syntax-highlighter'
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash'
import docker from 'react-syntax-highlighter/dist/esm/languages/prism/docker'
import yaml from 'react-syntax-highlighter/dist/esm/languages/prism/yaml'
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript'
import jsx from 'react-syntax-highlighter/dist/esm/languages/prism/jsx'
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json'
import nginx from 'react-syntax-highlighter/dist/esm/languages/prism/nginx'
import sql from 'react-syntax-highlighter/dist/esm/languages/prism/sql'
import powershell from 'react-syntax-highlighter/dist/esm/languages/prism/powershell'
import ini from 'react-syntax-highlighter/dist/esm/languages/prism/ini'
import { Check, Copy, FileCode2, SquareTerminal } from 'lucide-react'

Highlighter.registerLanguage('bash', bash)
Highlighter.registerLanguage('docker', docker)
Highlighter.registerLanguage('yaml', yaml)
Highlighter.registerLanguage('javascript', javascript)
Highlighter.registerLanguage('jsx', jsx)
Highlighter.registerLanguage('json', json)
Highlighter.registerLanguage('nginx', nginx)
Highlighter.registerLanguage('sql', sql)
Highlighter.registerLanguage('powershell', powershell)
Highlighter.registerLanguage('ini', ini)

const TERMINAL_LANGS = ['bash', 'powershell']

/**
 * <CodeBlock lang="bash" title="Terminal" code={`docker ps`} />
 * lang="text" ใช้แสดง output ของคำสั่ง (ไม่มีปุ่ม copy)
 */
export default function CodeBlock({ code, lang = 'bash', title, output = false }) {
  const [copied, setCopied] = useState(false)
  const text = code.replace(/\n$/, '')
  const isTerminal = TERMINAL_LANGS.includes(lang)
  const label = title ?? (isTerminal ? 'Terminal' : output ? 'Output' : null)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard ไม่อนุญาต */
    }
  }

  return (
    <figure className={`code${output ? ' code-output' : ''}`}>
      {label && (
        <figcaption className="code-head">
          {isTerminal ? <SquareTerminal size={15} aria-hidden /> : <FileCode2 size={15} aria-hidden />}
          <span className="code-title">{label}</span>
          {!output && (
            <button type="button" className="copy" onClick={copy} aria-label="คัดลอกโค้ด">
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'คัดลอกแล้ว' : 'Copy'}</span>
            </button>
          )}
        </figcaption>
      )}
      {!label && !output && (
        <button type="button" className="copy copy-float" onClick={copy} aria-label="คัดลอกโค้ด">
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
      )}
      {output || lang === 'text' ? (
        <pre className="code-body">
          <code>{text}</code>
        </pre>
      ) : (
        <Highlighter language={lang} useInlineStyles={false} PreTag="pre" className="code-body">
          {text}
        </Highlighter>
      )}
    </figure>
  )
}
