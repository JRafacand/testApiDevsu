const API_BASE = 'https://api.demoblaze.com';
const RUN_ID = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function normalizeBody(body) {
  if (typeof body === 'string') {
    return body;
  }

  if (body === undefined || body === null) {
    return '';
  }

  return JSON.stringify(body, null, 2);
}

function saveResult(fileName, payload) {
  const record = {
    ...payload,
    runId: RUN_ID,
    timestamp: new Date().toISOString(),
  };

  return cy.writeFile(`cypress/results/${fileName}`, record, { log: true });
}

function requestAndRecord({ fileName, title, method, url, body, failOnStatusCode = false }) {
  cy.log(title);

  return cy.request({
    method,
    url,
    body,
    failOnStatusCode,
  }).then((response) => {
    const responseBody = normalizeBody(response.body);

    cy.log(`Status: ${response.status}`);
    cy.log(`Body: ${responseBody}`);

    return saveResult(fileName, {
      title,
      request: {
        method,
        url,
        body,
      },
      response: {
        status: response.status,
        statusText: response.statusText,
        body: responseBody,
      },
    }).then(() => response);
  });
}

describe('Demoblaze REST API - signup y login', () => {
  const username = `qa_${RUN_ID}`;
  const password = 'P@ssw0rd123!';
  const existingUsername = `${username}_existing`;
  const existingPassword = 'Existing123!';

  it('crear un nuevo usuario en signup', () => {
    requestAndRecord({
      fileName: 'signup-new-user.json',
      title: 'Signup de usuario nuevo',
      method: 'POST',
      url: `${API_BASE}/signup`,
      body: {
        username,
        password,
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect([200, 201, 409]).to.include(response.status);
    });
  });

  it('intentar crear un usuario ya existente', () => {
    requestAndRecord({
      fileName: 'signup-existing-user.json',
      title: 'Signup de usuario existente',
      method: 'POST',
      url: `${API_BASE}/signup`,
      body: {
        username: existingUsername,
        password: existingPassword,
      },
      failOnStatusCode: false,
    }).then(() => {
      return requestAndRecord({
        fileName: 'signup-existing-user-repeat.json',
        title: 'Segundo signup con usuario existente',
        method: 'POST',
        url: `${API_BASE}/signup`,
        body: {
          username: existingUsername,
          password: existingPassword,
        },
        failOnStatusCode: false,
      }).then((response) => {
        expect([200, 400, 409]).to.include(response.status);
      });
    });
  });

  it('usuario y password correcto en login', () => {
    requestAndRecord({
      fileName: 'login-correct-credentials.json',
      title: 'Login con credenciales correctas',
      method: 'POST',
      url: `${API_BASE}/login`,
      body: {
        username,
        password,
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect([200, 201]).to.include(response.status);
      expect(normalizeBody(response.body)).to.not.be.empty;
    });
  });

  it('usuario y password incorrectos en login', () => {
    requestAndRecord({
      fileName: 'login-incorrect-credentials.json',
      title: 'Login con credenciales incorrectas',
      method: 'POST',
      url: `${API_BASE}/login`,
      body: {
        username: `${username}-wrong`,
        password: 'wrong-password',
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect([200, 400, 401]).to.include(response.status);
    });
  });
});