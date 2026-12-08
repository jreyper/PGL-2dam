// Componente reutilizable: external-link. Se puede usar desde distintas pantallas para no repetir código.
import { Href, Link } from 'expo-router';
import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';
import { type ComponentProps } from 'react';

// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Props = Omit<ComponentProps<typeof Link>, 'href'> & { href: Href & string };

// Componente o función ExternalLink: es el punto principal de esta parte del código.
export function ExternalLink({ href, ...rest }: Props) {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <Link
      target="_blank"
      {...rest}
      href={href}
      onPress={async (event) => {
        if (process.env.EXPO_OS !== 'web') {
          // Prevent the default behavior of linking to the default browser on native.
          event.preventDefault();
          // Open the link in an in-app browser.
          await openBrowserAsync(href, {
            presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
          });
        }
      }}
    />
  );
}
