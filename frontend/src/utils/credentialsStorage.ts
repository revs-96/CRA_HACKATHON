interface CredentialEntry {
  username: string;
  password: string;
  fullName: string;
  email: string;
  role: string;
  registeredAt: string;
  isFirstUser: boolean;
}

export const saveCredentials = async (
  username: string,
  password: string,
  fullName: string,
  isFirstUser: boolean
) => {
  const credential: CredentialEntry = {
    username,
    password,
    fullName,
    email: `${username}@miaoda.com`,
    role: isFirstUser ? 'admin' : 'cra',
    registeredAt: new Date().toISOString(),
    isFirstUser,
  };

  console.log('='.repeat(60));
  console.log('NEW ACCOUNT CREATED - SAVE THESE CREDENTIALS');
  console.log('='.repeat(60));
  console.log(JSON.stringify(credential, null, 2));
  console.log('='.repeat(60));
  console.log('Copy the above JSON and add it to:');
  console.log('DATA - Credentials/credentials.json');
  console.log('='.repeat(60));

  return credential;
};

export const displayLoginInstructions = (username: string) => {
  console.log('\n' + '='.repeat(60));
  console.log('LOGIN INSTRUCTIONS');
  console.log('='.repeat(60));
  console.log(`Username: ${username}`);
  console.log('Password: [the password you just entered]');
  console.log('\nNote: Use username only (without @miaoda.com)');
  console.log('='.repeat(60) + '\n');
};
