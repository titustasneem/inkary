# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetStoriesByGenre*](#getstoriesbygenre)
  - [*GetChaptersForStory*](#getchaptersforstory)
- [**Mutations**](#mutations)
  - [*CreateNewStory*](#createnewstory)
  - [*LikeChapter*](#likechapter)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetStoriesByGenre
You can execute the `GetStoriesByGenre` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getStoriesByGenre(vars: GetStoriesByGenreVariables): QueryPromise<GetStoriesByGenreData, GetStoriesByGenreVariables>;

interface GetStoriesByGenreRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStoriesByGenreVariables): QueryRef<GetStoriesByGenreData, GetStoriesByGenreVariables>;
}
export const getStoriesByGenreRef: GetStoriesByGenreRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getStoriesByGenre(dc: DataConnect, vars: GetStoriesByGenreVariables): QueryPromise<GetStoriesByGenreData, GetStoriesByGenreVariables>;

interface GetStoriesByGenreRef {
  ...
  (dc: DataConnect, vars: GetStoriesByGenreVariables): QueryRef<GetStoriesByGenreData, GetStoriesByGenreVariables>;
}
export const getStoriesByGenreRef: GetStoriesByGenreRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getStoriesByGenreRef:
```typescript
const name = getStoriesByGenreRef.operationName;
console.log(name);
```

### Variables
The `GetStoriesByGenre` query requires an argument of type `GetStoriesByGenreVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetStoriesByGenreVariables {
  genre: string;
}
```
### Return Type
Recall that executing the `GetStoriesByGenre` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetStoriesByGenreData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetStoriesByGenre`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getStoriesByGenre, GetStoriesByGenreVariables } from '@dataconnect/generated';

// The `GetStoriesByGenre` query requires an argument of type `GetStoriesByGenreVariables`:
const getStoriesByGenreVars: GetStoriesByGenreVariables = {
  genre: ..., 
};

// Call the `getStoriesByGenre()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getStoriesByGenre(getStoriesByGenreVars);
// Variables can be defined inline as well.
const { data } = await getStoriesByGenre({ genre: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getStoriesByGenre(dataConnect, getStoriesByGenreVars);

console.log(data.stories);

// Or, you can use the `Promise` API.
getStoriesByGenre(getStoriesByGenreVars).then((response) => {
  const data = response.data;
  console.log(data.stories);
});
```

### Using `GetStoriesByGenre`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getStoriesByGenreRef, GetStoriesByGenreVariables } from '@dataconnect/generated';

// The `GetStoriesByGenre` query requires an argument of type `GetStoriesByGenreVariables`:
const getStoriesByGenreVars: GetStoriesByGenreVariables = {
  genre: ..., 
};

// Call the `getStoriesByGenreRef()` function to get a reference to the query.
const ref = getStoriesByGenreRef(getStoriesByGenreVars);
// Variables can be defined inline as well.
const ref = getStoriesByGenreRef({ genre: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getStoriesByGenreRef(dataConnect, getStoriesByGenreVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.stories);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.stories);
});
```

## GetChaptersForStory
You can execute the `GetChaptersForStory` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getChaptersForStory(vars: GetChaptersForStoryVariables): QueryPromise<GetChaptersForStoryData, GetChaptersForStoryVariables>;

interface GetChaptersForStoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetChaptersForStoryVariables): QueryRef<GetChaptersForStoryData, GetChaptersForStoryVariables>;
}
export const getChaptersForStoryRef: GetChaptersForStoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getChaptersForStory(dc: DataConnect, vars: GetChaptersForStoryVariables): QueryPromise<GetChaptersForStoryData, GetChaptersForStoryVariables>;

interface GetChaptersForStoryRef {
  ...
  (dc: DataConnect, vars: GetChaptersForStoryVariables): QueryRef<GetChaptersForStoryData, GetChaptersForStoryVariables>;
}
export const getChaptersForStoryRef: GetChaptersForStoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getChaptersForStoryRef:
```typescript
const name = getChaptersForStoryRef.operationName;
console.log(name);
```

### Variables
The `GetChaptersForStory` query requires an argument of type `GetChaptersForStoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetChaptersForStoryVariables {
  storyId: UUIDString;
}
```
### Return Type
Recall that executing the `GetChaptersForStory` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetChaptersForStoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetChaptersForStoryData {
  chapters: ({
    id: UUIDString;
    chapterNumber: number;
    title: string;
    content: string;
    createdAt: TimestampString;
  } & Chapter_Key)[];
}
```
### Using `GetChaptersForStory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getChaptersForStory, GetChaptersForStoryVariables } from '@dataconnect/generated';

// The `GetChaptersForStory` query requires an argument of type `GetChaptersForStoryVariables`:
const getChaptersForStoryVars: GetChaptersForStoryVariables = {
  storyId: ..., 
};

// Call the `getChaptersForStory()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getChaptersForStory(getChaptersForStoryVars);
// Variables can be defined inline as well.
const { data } = await getChaptersForStory({ storyId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getChaptersForStory(dataConnect, getChaptersForStoryVars);

console.log(data.chapters);

// Or, you can use the `Promise` API.
getChaptersForStory(getChaptersForStoryVars).then((response) => {
  const data = response.data;
  console.log(data.chapters);
});
```

### Using `GetChaptersForStory`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getChaptersForStoryRef, GetChaptersForStoryVariables } from '@dataconnect/generated';

// The `GetChaptersForStory` query requires an argument of type `GetChaptersForStoryVariables`:
const getChaptersForStoryVars: GetChaptersForStoryVariables = {
  storyId: ..., 
};

// Call the `getChaptersForStoryRef()` function to get a reference to the query.
const ref = getChaptersForStoryRef(getChaptersForStoryVars);
// Variables can be defined inline as well.
const ref = getChaptersForStoryRef({ storyId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getChaptersForStoryRef(dataConnect, getChaptersForStoryVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.chapters);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.chapters);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateNewStory
You can execute the `CreateNewStory` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createNewStory(vars: CreateNewStoryVariables): MutationPromise<CreateNewStoryData, CreateNewStoryVariables>;

interface CreateNewStoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNewStoryVariables): MutationRef<CreateNewStoryData, CreateNewStoryVariables>;
}
export const createNewStoryRef: CreateNewStoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createNewStory(dc: DataConnect, vars: CreateNewStoryVariables): MutationPromise<CreateNewStoryData, CreateNewStoryVariables>;

interface CreateNewStoryRef {
  ...
  (dc: DataConnect, vars: CreateNewStoryVariables): MutationRef<CreateNewStoryData, CreateNewStoryVariables>;
}
export const createNewStoryRef: CreateNewStoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createNewStoryRef:
```typescript
const name = createNewStoryRef.operationName;
console.log(name);
```

### Variables
The `CreateNewStory` mutation requires an argument of type `CreateNewStoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateNewStoryVariables {
  title: string;
  genre: string;
  summary?: string | null;
  coverImageUrl?: string | null;
}
```
### Return Type
Recall that executing the `CreateNewStory` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateNewStoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateNewStoryData {
  story_insert: Story_Key;
}
```
### Using `CreateNewStory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createNewStory, CreateNewStoryVariables } from '@dataconnect/generated';

// The `CreateNewStory` mutation requires an argument of type `CreateNewStoryVariables`:
const createNewStoryVars: CreateNewStoryVariables = {
  title: ..., 
  genre: ..., 
  summary: ..., // optional
  coverImageUrl: ..., // optional
};

// Call the `createNewStory()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createNewStory(createNewStoryVars);
// Variables can be defined inline as well.
const { data } = await createNewStory({ title: ..., genre: ..., summary: ..., coverImageUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createNewStory(dataConnect, createNewStoryVars);

console.log(data.story_insert);

// Or, you can use the `Promise` API.
createNewStory(createNewStoryVars).then((response) => {
  const data = response.data;
  console.log(data.story_insert);
});
```

### Using `CreateNewStory`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createNewStoryRef, CreateNewStoryVariables } from '@dataconnect/generated';

// The `CreateNewStory` mutation requires an argument of type `CreateNewStoryVariables`:
const createNewStoryVars: CreateNewStoryVariables = {
  title: ..., 
  genre: ..., 
  summary: ..., // optional
  coverImageUrl: ..., // optional
};

// Call the `createNewStoryRef()` function to get a reference to the mutation.
const ref = createNewStoryRef(createNewStoryVars);
// Variables can be defined inline as well.
const ref = createNewStoryRef({ title: ..., genre: ..., summary: ..., coverImageUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createNewStoryRef(dataConnect, createNewStoryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.story_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.story_insert);
});
```

## LikeChapter
You can execute the `LikeChapter` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
likeChapter(vars: LikeChapterVariables): MutationPromise<LikeChapterData, LikeChapterVariables>;

interface LikeChapterRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: LikeChapterVariables): MutationRef<LikeChapterData, LikeChapterVariables>;
}
export const likeChapterRef: LikeChapterRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
likeChapter(dc: DataConnect, vars: LikeChapterVariables): MutationPromise<LikeChapterData, LikeChapterVariables>;

interface LikeChapterRef {
  ...
  (dc: DataConnect, vars: LikeChapterVariables): MutationRef<LikeChapterData, LikeChapterVariables>;
}
export const likeChapterRef: LikeChapterRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the likeChapterRef:
```typescript
const name = likeChapterRef.operationName;
console.log(name);
```

### Variables
The `LikeChapter` mutation requires an argument of type `LikeChapterVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface LikeChapterVariables {
  chapterId: UUIDString;
}
```
### Return Type
Recall that executing the `LikeChapter` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `LikeChapterData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface LikeChapterData {
  chapterLike_insert: ChapterLike_Key;
}
```
### Using `LikeChapter`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, likeChapter, LikeChapterVariables } from '@dataconnect/generated';

// The `LikeChapter` mutation requires an argument of type `LikeChapterVariables`:
const likeChapterVars: LikeChapterVariables = {
  chapterId: ..., 
};

// Call the `likeChapter()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await likeChapter(likeChapterVars);
// Variables can be defined inline as well.
const { data } = await likeChapter({ chapterId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await likeChapter(dataConnect, likeChapterVars);

console.log(data.chapterLike_insert);

// Or, you can use the `Promise` API.
likeChapter(likeChapterVars).then((response) => {
  const data = response.data;
  console.log(data.chapterLike_insert);
});
```

### Using `LikeChapter`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, likeChapterRef, LikeChapterVariables } from '@dataconnect/generated';

// The `LikeChapter` mutation requires an argument of type `LikeChapterVariables`:
const likeChapterVars: LikeChapterVariables = {
  chapterId: ..., 
};

// Call the `likeChapterRef()` function to get a reference to the mutation.
const ref = likeChapterRef(likeChapterVars);
// Variables can be defined inline as well.
const ref = likeChapterRef({ chapterId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = likeChapterRef(dataConnect, likeChapterVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.chapterLike_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.chapterLike_insert);
});
```

