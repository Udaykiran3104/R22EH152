// log.js
const { clientID, clientSecret } = require('./config'); 

const log = async (level, package, message) => {
  const stack = "frontend"; 
  
  const requestBody = {
    stack: stack,
    level: level.toLowerCase(),
    package: package.toLowerCase(),
    message: message
  };

  try {
    const response = await fetch("/evaluation-service/logs", { 
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-client-id': clientID,
        'x-client-secret': clientSecret,
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();
    if (response.status !== 200) {
      console.error('Failed to log:', data);
    } else {
      console.log('Log successful:', data.logID);
    }
  } catch (error) {
    console.error('An error occurred while logging:', error);
  }
};

module.exports = { log };