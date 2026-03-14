let isNative = false;

export async function initNativeShell() {
  if (!window.Capacitor?.isNativePlatform?.()) {
    return false;
  }

  isNative = true;
  document.body.classList.add('is-native-shell');

  try {
    const { StatusBar, Style } = await import('@capacitor/status-bar');
    await StatusBar.setStyle({ style: Style.Light });
    await StatusBar.setBackgroundColor({ color: '#0f172a' });
  } catch (error) {
    console.warn('StatusBar plugin non disponible.', error);
  }

  try {
    const { SplashScreen } = await import('@capacitor/splash-screen');
    await SplashScreen.hide();
  } catch (error) {
    console.warn('SplashScreen plugin non disponible.', error);
  }

  return true;
}

export function nativeShellEnabled() {
  return isNative;
}
