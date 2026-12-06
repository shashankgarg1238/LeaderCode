const axios = require("axios");

const LEETCODE_URL = "https://leetcode.com/graphql";

const getUserProfileQuery = ` 
query getUserProfile($username: String!) { 
  matchedUser(username: $username) {
    username
    profile {
      realName
      ranking
      reputation
      userAvatar
    }
    submitStats {
      acSubmissionNum {
        difficulty
        count
      }
    }
  }
}
`;

const fetchLeetCodeProfile = async (username) => {
  try {
    const response = await axios.post(
      LEETCODE_URL,
      {
        query: getUserProfileQuery,
        variables: {
          username,
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.data.matchedUser; 
  } catch (error) {
    throw new Error("Failed to fetch LeetCode profile");
  }
};

module.exports = {
  fetchLeetCodeProfile,
};