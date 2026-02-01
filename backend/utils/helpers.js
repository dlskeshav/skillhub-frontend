const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

const calculateRank = (applications) => {
  // Sort by score (descending) and then by submission time (ascending)
  const sorted = applications
    .filter(app => app.score !== undefined && app.score !== null)
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score; // Higher score first
      }
      // If scores are equal, earlier submission wins
      return new Date(a.submittedAt) - new Date(b.submittedAt);
    });

  return sorted.map((app, index) => ({
    ...app,
    rank: index + 1,
  }));
};

const evaluateMCQAnswer = (answer, correctAnswer) => {
  return answer === correctAnswer ? 1 : 0;
};

const evaluateCodingSubmission = (submission, testCases) => {
  // This is a simplified version
  // In production, you'd run the code against test cases safely
  let passedTests = 0;
  
  // Placeholder logic - would need actual code execution environment
  if (submission && testCases.length > 0) {
    passedTests = Math.ceil(testCases.length / 2); // Simplified for demo
  }

  return (passedTests / testCases.length) * 100;
};

const getTopShortlistedCandidates = (applications, limit = 50) => {
  return applications
    .filter(app => app.score !== undefined)
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return new Date(a.submittedAt) - new Date(b.submittedAt);
    })
    .slice(0, limit);
};

module.exports = {
  generateToken,
  calculateRank,
  evaluateMCQAnswer,
  evaluateCodingSubmission,
  getTopShortlistedCandidates,
};
