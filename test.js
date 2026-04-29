// ================================
// aienv - Test File
// ================================

const { loadAiEnv } = require('./index')

// Test 1 — Load the config
console.log('Testing aienv...')
console.log('-------------------')

const env = loadAiEnv()

// Test 2 — Check the mode
console.log('Mode:', env.mode)

// Test 3 — Check the agent
console.log('Agent Name:', env.agent.name)
console.log('Is AI:', env.isAI)
console.log('Scope:', env.scope)

// Test 4 — Check the keys
console.log('Keys:', env.keys)

console.log('-------------------')
console.log('aienv loaded successfully!')