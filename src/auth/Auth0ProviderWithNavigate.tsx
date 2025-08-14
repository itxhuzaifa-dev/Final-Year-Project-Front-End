import { AppState, Auth0Provider } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";

type Props = {
  children: React.ReactNode;
};

const Auth0ProviderWithNavigate = ({ children }: Props) => {
  const navigate = useNavigate();

  const domain = import.meta.env.VITE_AUTH0_DOMAIN || "dev-s2rz43zz5k4dqte7.us.auth0.com"
  const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID || "vVF0BXpcfsqfAHoXuR7rOMTEJwE935hn"
  const redirectUri = import.meta.env.VITE_AUTH0_CALLBACK_URL || "http://localhost:5173"
  const audience = import.meta.env.VITE_AUTH0_AUDIENCE || "mern-food-app-ordering-api"

  if (!domain || !clientId || !redirectUri || !audience) {
    throw new Error("unable to initialise auth");
  }

  const onRedirectCallback = (appState?: AppState) => {
    navigate(appState?.returnTo || "/auth-callback");
  };

  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: redirectUri,
        audience,
      }}
      onRedirectCallback={onRedirectCallback}
    >
      {children}
    </Auth0Provider>
  );
};

export default Auth0ProviderWithNavigate;
