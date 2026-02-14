import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.onlineautospare.app',
  appName: 'onlineautospare',
  webDir: 'build',
  server: {
    androidScheme: 'https'
  }
};

export default config;
