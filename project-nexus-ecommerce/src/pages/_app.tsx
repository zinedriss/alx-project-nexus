// src/pages/_app.tsx
import '@/styles/globals.css'; // Make sure this line is here
import type { AppProps } from 'next/app';

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}