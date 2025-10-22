import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface ChapterLike_Key {
  userId: UUIDString;
  chapterId: UUIDString;
  __typename?: 'ChapterLike_Key';
}

export interface Chapter_Key {
  id: UUIDString;
  __typename?: 'Chapter_Key';
}

export interface Character_Key {
  id: UUIDString;
  __typename?: 'Character_Key';
}

export interface Comment_Key {
  id: UUIDString;
  __typename?: 'Comment_Key';
}

export interface CreateNewStoryData {
  story_insert: Story_Key;
}

export interface CreateNewStoryVariables {
  title: string;
  genre: string;
  summary?: string | null;
  coverImageUrl?: string | null;
}

export interface Follow_Key {
  followerId: UUIDString;
  followedUserId: UUIDString;
  __typename?: 'Follow_Key';
}

export interface GetChaptersForStoryData {
  chapters: ({
    id: UUIDString;
    chapterNumber: number;
    title: string;
    content: string;
    createdAt: TimestampString;
  } & Chapter_Key)[];
}

export interface GetChaptersForStoryVariables {
  storyId: UUIDString;
}

export interface GetStoriesByGenreData {
  stories: ({
    id: UUIDString;
    title: string;
    summary?: string | null;
    coverImageUrl?: string | null;
    author?: {
      id: UUIDString;
      displayName?: string | null;
    } & User_Key;
  } & Story_Key)[];
}

export interface GetStoriesByGenreVariables {
  genre: string;
}

export interface LikeChapterData {
  chapterLike_insert: ChapterLike_Key;
}

export interface LikeChapterVariables {
  chapterId: UUIDString;
}

export interface StoryLike_Key {
  userId: UUIDString;
  storyId: UUIDString;
  __typename?: 'StoryLike_Key';
}

export interface Story_Key {
  id: UUIDString;
  __typename?: 'Story_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

export interface WorldItem_Key {
  id: UUIDString;
  __typename?: 'WorldItem_Key';
}

interface CreateNewStoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNewStoryVariables): MutationRef<CreateNewStoryData, CreateNewStoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateNewStoryVariables): MutationRef<CreateNewStoryData, CreateNewStoryVariables>;
  operationName: string;
}
export const createNewStoryRef: CreateNewStoryRef;

export function createNewStory(vars: CreateNewStoryVariables): MutationPromise<CreateNewStoryData, CreateNewStoryVariables>;
export function createNewStory(dc: DataConnect, vars: CreateNewStoryVariables): MutationPromise<CreateNewStoryData, CreateNewStoryVariables>;

interface GetStoriesByGenreRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStoriesByGenreVariables): QueryRef<GetStoriesByGenreData, GetStoriesByGenreVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetStoriesByGenreVariables): QueryRef<GetStoriesByGenreData, GetStoriesByGenreVariables>;
  operationName: string;
}
export const getStoriesByGenreRef: GetStoriesByGenreRef;

export function getStoriesByGenre(vars: GetStoriesByGenreVariables): QueryPromise<GetStoriesByGenreData, GetStoriesByGenreVariables>;
export function getStoriesByGenre(dc: DataConnect, vars: GetStoriesByGenreVariables): QueryPromise<GetStoriesByGenreData, GetStoriesByGenreVariables>;

interface LikeChapterRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: LikeChapterVariables): MutationRef<LikeChapterData, LikeChapterVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: LikeChapterVariables): MutationRef<LikeChapterData, LikeChapterVariables>;
  operationName: string;
}
export const likeChapterRef: LikeChapterRef;

export function likeChapter(vars: LikeChapterVariables): MutationPromise<LikeChapterData, LikeChapterVariables>;
export function likeChapter(dc: DataConnect, vars: LikeChapterVariables): MutationPromise<LikeChapterData, LikeChapterVariables>;

interface GetChaptersForStoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetChaptersForStoryVariables): QueryRef<GetChaptersForStoryData, GetChaptersForStoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetChaptersForStoryVariables): QueryRef<GetChaptersForStoryData, GetChaptersForStoryVariables>;
  operationName: string;
}
export const getChaptersForStoryRef: GetChaptersForStoryRef;

export function getChaptersForStory(vars: GetChaptersForStoryVariables): QueryPromise<GetChaptersForStoryData, GetChaptersForStoryVariables>;
export function getChaptersForStory(dc: DataConnect, vars: GetChaptersForStoryVariables): QueryPromise<GetChaptersForStoryData, GetChaptersForStoryVariables>;

