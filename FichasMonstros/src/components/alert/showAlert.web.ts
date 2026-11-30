// No navegador o Alert do React Native não faz nada, então usamos o do próprio browser.
export const showAlert = (title: string, message?: string) => window.alert(message ? `${title}\n\n${message}` : title);
