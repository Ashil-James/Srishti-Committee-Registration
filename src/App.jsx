import { MotionConfig } from 'motion/react';
import { Toaster } from 'sonner';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppRoutes />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#151619',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#F6F6F4',
          },
        }}
      />
    </MotionConfig>
  );
}
