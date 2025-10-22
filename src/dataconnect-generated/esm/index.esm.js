import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'storyhub-platform',
  location: 'us-east4'
};

export const createNewStoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewStory', inputVars);
}
createNewStoryRef.operationName = 'CreateNewStory';

export function createNewStory(dcOrVars, vars) {
  return executeMutation(createNewStoryRef(dcOrVars, vars));
}

export const getStoriesByGenreRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStoriesByGenre', inputVars);
}
getStoriesByGenreRef.operationName = 'GetStoriesByGenre';

export function getStoriesByGenre(dcOrVars, vars) {
  return executeQuery(getStoriesByGenreRef(dcOrVars, vars));
}

export const likeChapterRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'LikeChapter', inputVars);
}
likeChapterRef.operationName = 'LikeChapter';

export function likeChapter(dcOrVars, vars) {
  return executeMutation(likeChapterRef(dcOrVars, vars));
}

export const getChaptersForStoryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetChaptersForStory', inputVars);
}
getChaptersForStoryRef.operationName = 'GetChaptersForStory';

export function getChaptersForStory(dcOrVars, vars) {
  return executeQuery(getChaptersForStoryRef(dcOrVars, vars));
}

