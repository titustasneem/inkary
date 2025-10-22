const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'storyhub-platform',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createNewStoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewStory', inputVars);
}
createNewStoryRef.operationName = 'CreateNewStory';
exports.createNewStoryRef = createNewStoryRef;

exports.createNewStory = function createNewStory(dcOrVars, vars) {
  return executeMutation(createNewStoryRef(dcOrVars, vars));
};

const getStoriesByGenreRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStoriesByGenre', inputVars);
}
getStoriesByGenreRef.operationName = 'GetStoriesByGenre';
exports.getStoriesByGenreRef = getStoriesByGenreRef;

exports.getStoriesByGenre = function getStoriesByGenre(dcOrVars, vars) {
  return executeQuery(getStoriesByGenreRef(dcOrVars, vars));
};

const likeChapterRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'LikeChapter', inputVars);
}
likeChapterRef.operationName = 'LikeChapter';
exports.likeChapterRef = likeChapterRef;

exports.likeChapter = function likeChapter(dcOrVars, vars) {
  return executeMutation(likeChapterRef(dcOrVars, vars));
};

const getChaptersForStoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetChaptersForStory', inputVars);
}
getChaptersForStoryRef.operationName = 'GetChaptersForStory';
exports.getChaptersForStoryRef = getChaptersForStoryRef;

exports.getChaptersForStory = function getChaptersForStory(dcOrVars, vars) {
  return executeQuery(getChaptersForStoryRef(dcOrVars, vars));
};
