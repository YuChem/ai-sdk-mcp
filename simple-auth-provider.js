/**
 * Dummy OAuth Client Provider that implements authorization via HTTP Authorization header.
 * All other methods are stubs to ensure calls don't break.
 */
export class DummyAuthProvider {
    constructor(tocken_cb, redirectUrl = 'http://localhost:3000/callback') {
        this.tocken_cb = tocken_cb;
        this._redirectUrl = redirectUrl;
    }

    /**
     * The URL to redirect the user agent to after authorization.
     */
    get redirectUrl() {
        return this._redirectUrl;
    }

    /**
     * Metadata about this OAuth client.
     */
    get clientMetadata() {
        return {
            client_name: 'Simple Auth Client',
            client_uri: 'http://localhost:3000',
            redirect_uris: [this._redirectUrl],
            grant_types: ['authorization_code'],
            response_types: ['code'],
            scope: 'read write'
        };
    }

    /**
     * Returns a OAuth2 state parameter (stub).
     */
    state() {
        return 'stub-state';
    }

    /**
     * Loads information about this OAuth client (stub).
     */
    clientInformation() {
        return {
            client_id: 'stub-client-id',
            client_secret: 'stub-client-secret'
        };
    }

    /**
     * Saves client information (stub).
     */
    saveClientInformation(clientInformation) {
        // Stub - do nothing
    }

    /**
     * Loads any existing OAuth tokens
     */
    tokens ()  {
        return this.tocken_cb();
    }

    /**
     * Stores new OAuth tokens (stub).
     */
    saveTokens(tokens) {
        // Stub - do nothing
    }

    /**
     * Redirects to authorization URL (stub).
     */
    redirectToAuthorization(authorizationUrl) {
        // Stub - do nothing
        console.log('Would redirect to:', authorizationUrl.toString());
    }

    /**
     * Saves PKCE code verifier (stub).
     */
    saveCodeVerifier(codeVerifier) {
        // Stub - do nothing
    }

    /**
     * Loads PKCE code verifier (stub).
     */
    codeVerifier() {
        return 'stub-code-verifier';
    }

    /**
     * Adds custom client authentication to OAuth token requests.
     * This is the main method that adds the Authorization header.
     */
    addClientAuthentication(headers, params, url, metadata) {

    }

    /**
     * Validates resource URL (stub).
     */
    validateResourceURL(serverUrl, resource) {
        return Promise.resolve(undefined);
    }

    /**
     * Invalidates credentials (stub).
     */
    invalidateCredentials(scope) {
        // Stub - do nothing
    }
}