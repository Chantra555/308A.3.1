// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./database.js";

async function getUserData(id) {
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3,
  };
  try {
    // Get which database contains this user
    const dbName = await central(id);

    // Fetch from both the user's specific db and vault in parallel
    const [basicInfo, personalInfo] = await Promise.all([
      dbs[dbName](id),
      vault(id),
    ]);

    // Combine all data into required format
    return {
      id: id,
      name: personalInfo.name,
      username: basicInfo.username,
      email: personalInfo.email,
      address: personalInfo.address,
      phone: personalInfo.phone,
      website: basicInfo.website,
      company: basicInfo.company,
    };
  } catch (error) {
    return Promise.reject(`Failed to retrieve user data: ${error}`);
  }
  
}

getUserData(3)
  .then(user => console.log(user))
  .catch(err => console.error(err));

  // Test with valid IDs (1-10)
getUserData(1).then(data => console.log(data));
getUserData(5).then(data => console.log(data));

// Test error cases (outside 1-10 range)
getUserData(0).catch(error => console.log(error));
getUserData(100).catch(error => console.log(error));

