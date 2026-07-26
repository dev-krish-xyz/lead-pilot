import app from './app';

const PORT = process.env.PORT ?? 4000;

app.listen(PORT, () => {
  console.log(`🚀  LeadPilot API → http://localhost:${PORT}`);
  console.log(`   Health check → http://localhost:${PORT}/health`);
});
