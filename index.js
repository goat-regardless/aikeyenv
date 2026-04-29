// ================================
// aienv - AI Environment Manager
// Built by Ali
// ================================

const fs = require('fs')
const path = require('path')
const TOML = require('@iarna/toml')

function loadAiEnv(configPath = '.aienv.toml') {
  const fullPath = path.resolve(configPath)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const config = TOML.parse(fileContents)
  const mode = config.aienv.mode

  const env = {
    mode: mode,
    agent: config.agent,
    isAI: config.agent.origin,
    scope: config.agent.scope,
  }

  if (mode === 'demo') {
    env.keys = config.keys
    console.log('[aienv] DEMO mode — safe demo keys loaded')
  } else if (mode === 'production') {
    console.log('[aienv] PRODUCTION mode — loading real keys')
    require('dotenv').config({ path: config.production.env_path })
    env.keys = {
      stripe: process.env.STRIPE_KEY,
      openai: process.env.OPENAI_KEY,
      custom: process.env.CUSTOM_API_KEY,
    }
  }

  return env
}

module.exports = { loadAiEnv }