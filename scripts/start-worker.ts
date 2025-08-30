#!/usr/bin/env tsx

import { startWorker } from '../lib/worker'

async function main() {
  console.log('Starting pg-boss worker...')
  
  try {
    await startWorker()
    
    process.on('SIGINT', () => {
      console.log('\nReceived SIGINT, gracefully shutting down...')
      process.exit(0)
    })
    
    process.on('SIGTERM', () => {
      console.log('\nReceived SIGTERM, gracefully shutting down...')
      process.exit(0)
    })
    
    console.log('Worker is running. Press Ctrl+C to stop.')
    
  } catch (error) {
    console.error('Failed to start worker:', error)
    process.exit(1)
  }
}

main()