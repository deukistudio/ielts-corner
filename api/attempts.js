const attempts = [];

module.exports = (request, response) => {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    response.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const attempt = request.body && typeof request.body === 'object'
    ? request.body
    : {};
  const savedAttempt = {
    ...attempt,
    id: `attempt-${Date.now()}`,
    createdAt: new Date().toISOString()
  };
  attempts.push(savedAttempt);

  response.status(201).json({ attempt: savedAttempt, nextAction: 'review-mistake' });
};
