import { startMockupWorker } from '../lib/mockup-worker';

async function main() {
  try {
    console.log('Starting mockup worker...');
    await startMockupWorker();
    console.log('Mockup worker started successfully');
    
    // Keep the process running
    process.on('SIGINT', () => {
      console.log('Received SIGINT, shutting down gracefully...');
      process.exit(0);
    });
    
    process.on('SIGTERM', () => {
      console.log('Received SIGTERM, shutting down gracefully...');
      process.exit(0);
    });
  } catch (error) {
    console.error('Failed to start mockup worker:', error);
    process.exit(1);
  }
}

main();
